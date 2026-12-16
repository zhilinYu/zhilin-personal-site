(function () {
  'use strict';

  const own = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
  const text = v => typeof v === 'string' && v.trim() !== '';
  const identifier = v => typeof v === 'string' && /^[A-Za-z][A-Za-z0-9_.-]*$/.test(v);
  const matches = (v, type) => typeof v === type && (type !== 'number' || Number.isFinite(v));
  const operators = new Map([
    ['eq', ['=', (a, b) => a === b]], ['ne', ['≠', (a, b) => a !== b]],
    ['gt', ['>', (a, b) => a > b]], ['gte', ['≥', (a, b) => a >= b]],
    ['lt', ['<', (a, b) => a < b]], ['lte', ['≤', (a, b) => a <= b]]
  ]);

  // Date.parse 会把不存在的日期顺延到下个月，先单独检查日历。
  function time(value) {
    if (typeof value !== 'string') return NaN;
    const parts = /^(\d{4})-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,3})?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.exec(value);
    if (!parts) return NaN;
    const [, year, month, day] = parts.map(Number);
    const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    const days = [0, 31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return day <= days[month] ? Date.parse(value) : NaN;
  }

  function validate(model) {
    const errors = [];
    const error = (path, message) => errors.push(`${path}：${message}`);
    const id = v => identifier(v) ? '' : '应为字母开头的 ASCII 标识符';
    const str = v => text(v) ? '' : '应为非空字符串';
    const date = v => Number.isFinite(time(v)) ? '' : '应为有效的带时区 ISO 8601 时间（含秒）';
    const number = v => Number.isFinite(v) ? '' : '应为有限数值';
    const count = v => Number.isSafeInteger(v) && v >= 0 ? '' : '基数应为非负整数';
    const array = v => Array.isArray(v) ? '' : '应为数组';
    const any = () => '';
    const ref = (map, label) => v => id(v) || (map.has(v) ? '' : `${label}不存在（${v}）`);
    const choice = values => v => values.includes(v) ? '' : `仅允许 ${values.join('、')}`;

    function record(row, path, required, optional = {}) {
      if (!row || typeof row !== 'object' || Array.isArray(row)) {
        error(path, '应为对象');
        return false;
      }
      for (const key of Object.keys(row)) {
        if (!own(required, key) && !own(optional, key)) error(`${path}.${key}`, '未知字段');
      }
      for (const [key, check] of Object.entries({ ...required, ...optional })) {
        const issue = own(row, key) ? check(row[key]) : own(required, key) ? '缺少必填字段' : '';
        if (issue) error(`${path}.${key}`, issue);
      }
      return true;
    }

    function rows(list, path, required, optional, visit = () => {}) {
      const index = new Map();
      if (!Array.isArray(list)) return index;
      for (let i = 0; i < list.length; i++) {
        const row = list[i], p = `${path}[${i}]`;
        if (!record(row, p, required, optional)) continue;
        if (own(required, 'id') && identifier(row.id)) {
          if (index.has(row.id)) error(`${p}.id`, `标识符重复（${row.id}）`);
          else index.set(row.id, row);
        }
        visit(row, p);
      }
      return index;
    }

    function bounds(row, path) {
      if (Number.isFinite(row.min) && Number.isFinite(row.max) && row.min > row.max) {
        error(`${path}.max`, '上限不能小于下限');
      }
    }

    try {
      if (!record(model, '$', {
        version: choice([1]), id, title: str, description: str, question: str, asOf: date,
        focus: id, role: str, types: array, relations: array, objects: array, links: array,
        sources: array, facts: array, actions: array
      })) return errors;

      const fields = new Map();
      const types = rows(model.types, 'types', { id, name: str, kind: str, fields: array }, {}, (t, path) => {
        fields.set(t.id, rows(t.fields, `${path}.fields`, {
          id, name: str, type: choice(['string', 'number', 'boolean'])
        }, { unit: str, options: array, min: number, max: number }, (f, p) => {
          bounds(f, p);
          if (f.type !== 'number' && (own(f, 'min') || own(f, 'max'))) error(p, '仅数值字段可设置范围');
          if (Array.isArray(f.options)) {
            for (const [i, value] of f.options.entries()) {
              if (!matches(value, f.type)) error(`${p}.options[${i}]`, '选项与字段类型不符');
            }
          }
        }));
      });
      const type = ref(types, '类型');
      const relations = rows(model.relations, 'relations', { id, name: str, from: type, to: type },
        { min: count, max: count }, bounds);
      const objects = rows(model.objects, 'objects', { id, name: str, type });
      const object = ref(objects, '对象');
      if (identifier(model.focus) && !objects.has(model.focus)) error('$.focus', '对象不存在');
      const sources = rows(model.sources, 'sources', { id, name: str, ref: str });
      const edges = new Map();
      rows(model.links, 'links', { from: object, rel: ref(relations, '关系'), to: object }, {}, (l, p) => {
        const rel = relations.get(l.rel);
        if (!rel) return;
        if (objects.get(l.from)?.type !== rel.from) error(`${p}.from`, '关系起点类型不符');
        if (objects.get(l.to)?.type !== rel.to) error(`${p}.to`, '关系终点类型不符');
        if (!identifier(l.from) || !identifier(l.to)) return;
        const key = `${l.from}:${l.rel}`;
        if (!edges.has(key)) edges.set(key, new Set());
        if (edges.get(key).has(l.to)) error(p, '关系边重复');
        edges.get(key).add(l.to);
      });
      for (const obj of objects.values()) {
        for (const rel of relations.values()) {
          if (rel.from !== obj.type) continue;
          const n = edges.get(`${obj.id}:${rel.id}`)?.size ?? 0;
          if (n < rel.min || n > rel.max) error(`objects[${obj.id}]`, `关系 ${rel.id} 出边数 ${n} 不符合基数 ${rel.min ?? 0} 至 ${rel.max ?? '不限'}`);
        }
      }

      const history = new Set();
      rows(model.facts, 'facts', {
        id, object, field: id, value: any, status: choice(['observed', 'hypothesis', 'unknown']),
        at: date, knownAt: date, source: ref(sources, '来源')
      }, { note: v => typeof v === 'string' ? '' : '应为字符串' }, (fact, p) => {
        const f = fields.get(objects.get(fact.object)?.type)?.get(fact.field);
        if (!f) error(`${p}.field`, '对象类型未定义此字段');
        const v = fact.value;
        if (fact.status === 'unknown') {
          if (v !== null) error(`${p}.value`, '未知值必须为 null');
        } else if (f) {
          if (!matches(v, f.type)) error(`${p}.value`, `类型应为 ${f.type}`);
          else if (Array.isArray(f.options) && !f.options.includes(v)) error(`${p}.value`, '不在可选值中');
          else if (typeof v === 'number' && (v < f.min || v > f.max)) error(`${p}.value`, '超出字段范围');
        }
        const at = time(fact.at), known = time(fact.knownAt);
        if (identifier(fact.object) && identifier(fact.field) && Number.isFinite(at) && Number.isFinite(known)) {
          const key = `${fact.object}:${fact.field}:${at}:${known}`;
          if (history.has(key)) error(p, '同对象同字段的生效时间和获知时间重复');
          history.add(key);
        }
      });

      rows(model.actions, 'actions', { id, name: str, target: type, roles: array, effect: str, checks: array }, {}, (action, p) => {
        if (Array.isArray(action.roles)) {
          if (!action.roles.length) error(`${p}.roles`, '至少需要一个角色');
          for (const [i, role] of action.roles.entries()) if (!text(role)) error(`${p}.roles[${i}]`, '角色应为非空字符串');
        }
        if (Array.isArray(action.checks) && !action.checks.length) error(`${p}.checks`, '至少需要一个检查条件');
        rows(action.checks, `${p}.checks`, { label: str, field: id, op: choice([...operators.keys()]), value: any },
          { via: ref(relations, '关系') }, (c, path) => {
            let target = action.target;
            if (own(c, 'via')) {
              const relation = relations.get(c.via);
              if (!relation) return;
              if (relation.from !== target) error(`${path}.via`, '关系起点类型与动作目标不符');
              target = relation.to;
            }
            const f = fields.get(target)?.get(c.field);
            if (!f) error(`${path}.field`, '检查对象类型未定义此字段');
            else {
              if (!matches(c.value, f.type)) error(`${path}.value`, `期望值类型应为 ${f.type}`);
              if (f.type !== 'number' && !['eq', 'ne'].includes(c.op)) error(`${path}.op`, '大小比较仅适用于数值');
            }
          });
      });
    } catch {
      error('$', '无法读取模型，请检查输入是否为有效 JSON 数据');
    }
    return errors;
  }

  function snapshot(model, asOf = model.asOf) {
    const cutoff = time(asOf);
    if (!Number.isFinite(cutoff)) throw new RangeError('asOf：截点时间无效，须含秒和时区');
    const state = Object.create(null);
    for (const obj of model.objects) state[obj.id] = Object.create(null);
    for (const fact of model.facts) {
      const at = time(fact.at), known = time(fact.knownAt);
      if (at > cutoff || known > cutoff) continue;
      const row = state[fact.object], old = row[fact.field];
      if (!old || at > time(old.at) || (at === time(old.at) && known > time(old.knownAt))) {
        row[fact.field] = fact;
      }
    }
    return state;
  }

  function evaluate(model, objectId, role = model.role, asOf = model.asOf) {
    const obj = model.objects.find(o => o.id === objectId);
    if (!obj) throw new RangeError(`objectId：未知对象 ${String(objectId)}`);
    const state = snapshot(model, asOf);
    function check({ label, via, field, op, value }) {
      const targets = via ? model.links.filter(l => l.from === objectId && l.rel === via).map(l => l.to) : [objectId];
      const [symbol, compare] = operators.get(op);
      const factIds = [], details = [];
      let ok = targets.length > 0;
      if (!ok) details.push(`关系 ${via} 缺少终点`);
      for (const target of targets) {
        const fact = state[target][field];
        if (fact) factIds.push(fact.id);
        const actual = !fact ? '缺失' : fact.status === 'unknown' ? '未知（null）' :
          (fact.status === 'hypothesis' ? '推测 ' : '') + JSON.stringify(fact.value);
        const passed = fact?.status === 'observed' && compare(fact.value, value);
        if (!passed) ok = false;
        details.push(`${target}.${field} ${actual}（${passed ? '满足' : '不满足'}）`);
      }
      return { label, ok, reason: `${details.join('，')}。期望已观测的 ${field} ${symbol} ${JSON.stringify(value)}`, factIds };
    }
    return model.actions.filter(a => a.target === obj.type).map(({ id, name, effect, roles, checks }) => {
      const roleOk = roles.includes(role);
      const results = checks.map(check);
      return { id, name, effect, allowed: roleOk && results.length > 0 && results.every(c => c.ok), roleOk, checks: results };
    });
  }

  const api = { validate, snapshot, evaluate };
  if (typeof module === 'object' && module && module.exports) module.exports = api;
  else globalThis.Ontology = api;
})();
