
import dayjs from 'dayjs/esm/index.js'
import { v4 as uuidv4 } from 'uuid'
let todayStr = new Date().toISOString().replace(/T.*$/, '') // YYYY-MM-DD of today

export const Initdata = [
  {
    id: uuidv4(),
    title: '录制前端性能优化课程',
    start: todayStr,
    backgroundColor: 'green',
  },
  {
    id: uuidv4(),
    title: '简历辅导',
    start: dayjs(todayStr).format('YYYY-MM-DD HH:mm:ss'),
    backgroundColor: 'gray',
  },
]

// export function createEventId() {
//   return String(eventGuid++)
// }
