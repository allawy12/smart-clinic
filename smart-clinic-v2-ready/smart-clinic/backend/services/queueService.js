/**
 * Smart Clinic — Queue Service (Live Queue + Waitlist business logic)
 * backend/services/queueService.js
 *
 * NOTE: in-memory queue for demo; production should persist to DB/cache.
 */
'use strict';
const whatsapp = require('./../utils/whatsapp');

let queue    = [];
let waitlist = [];
let doneCount = 0;

module.exports = {
  getQueue()    { return queue; },
  getWaitlist() { return waitlist; },

  setQueue(q)    { queue = q; },
  setWaitlist(w) { waitlist = w; },

  /**
   * Call next patient in queue. If a slot opens and waitlist has people,
   * notify the first person automatically.
   */
  async callNext() {
    const finished = queue.shift();
    doneCount++;
    if (queue.length) queue[0].status = 'يُكشف';

    if (waitlist.length) {
      const next = waitlist[0];
      await whatsapp.notifyWaitlist(next.phone, queue[0]?.eta || 'قريباً');
    }
    return { finished, current: queue[0] || null, doneCount };
  },

  markNoShow() {
    const removed = queue.shift();
    doneCount++;
    if (queue.length) queue[0].status = 'يُكشف';
    return removed;
  },

  stats() {
    return {
      waiting: queue.filter(q => q.status === 'انتظار').length,
      done: doneCount,
      current: queue[0] || null,
    };
  },

  addToWaitlist(entry) {
    waitlist.push(entry);
    return waitlist;
  },

  async promoteWaitlist(id) {
    const idx = waitlist.findIndex(w => w.id === id);
    if (idx === -1) return null;
    const [person] = waitlist.splice(idx, 1);
    await whatsapp.notifyWaitlist(person.phone, 'تم تأكيد حجزك');
    return person;
  }
};
