import { EventEmitter } from 'node:events';

/**
 * Says which course students were just written to the database (2026-12-23), so the list kept in memory
 * (services/CourseCache.js) reads only those again. models/CourseStudent.js calls it after every write;
 * code that writes past the model (CourseStudent.collection…) must call `courseChanged()` itself.
 * `ids`: the students changed, or null when it is not known which (everything is read again).
 */
const bus = new EventEmitter();
export const courseChanged = (ids = null) => bus.emit('change', ids ? ids.map(String) : null);
export const onCourseChange = fn => { bus.on('change', fn); return () => bus.off('change', fn); };

const asIds = v => (v === undefined || v === null ? null : Array.isArray(v.$in) ? v.$in : v.$in || v.$ne || v.$nin || v.$exists !== undefined ? null : [v]);
/** The ids a query's filter names, or null when it finds students some other way. */
export const idsOfFilter = filter => asIds(filter?._id);

const WRITES = ['updateOne', 'updateMany', 'replaceOne', 'findOneAndUpdate', 'findOneAndReplace', 'findOneAndDelete', 'deleteOne', 'deleteMany'];

/** Hooks for the CourseStudent schema: every write through the model is announced. */
export function announceWrites(schema) {
  schema.post('save', doc => { courseChanged([doc._id]); });
  schema.post('insertMany', docs => { courseChanged((docs || []).map(d => d._id)); });
  schema.post('deleteOne', { query: false, document: true }, doc => { courseChanged([doc._id]); });
  schema.pre(WRITES, { query: true, document: false }, async function before() {
    // A filter without ids (a family's code, a level): note who it finds before the write changes that.
    this._courseIds = idsOfFilter(this.getFilter()) || await this.model.distinct('_id', this.getFilter());
  });
  schema.post(WRITES, { query: true, document: false }, function after() { if (this._courseIds?.length) courseChanged(this._courseIds); });
}
