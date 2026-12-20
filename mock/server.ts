import type { IncomingMessage, ServerResponse } from 'node:http'
import type { Plugin } from 'vite'

import { DICT_TYPE } from '../src/utils/constants/dict-enum.ts'

type Method = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'OPTIONS'

interface MockContext {
  method: Method
  path: string
  query: URLSearchParams
  body: any
  req: IncomingMessage
  res: ServerResponse
}

interface MockResult {
  data?: any
  raw?: string
  status?: number
  headers?: Record<string, string>
}

const ok = (data: any): MockResult => ({ data: { code: 0, msg: '', data } })
const fail = (code: number, msg: string): MockResult => ({ data: { code, msg, data: null } })

const hash = (value: string) => {
  let result = 0
  for (let i = 0; i < value.length; i++) {
    result = (result * 31 - value.charCodeAt(i)) | 0
  }
  return Math.abs(result)
}

const time = (offsetDays = 0) =>
  new Date(Date.now() - offsetDays * 24 * 60 * 60 * 1000).toISOString().replace('T', ' ').slice(0, 19)

const pick = <T>(items: T[], seed: number): T => items[seed % items.length]

const readBody = (req: IncomingMessage): Promise<any> =>
  new Promise((resolve) => {
    const chunks: Buffer[] = []
    req.on('data', (chunk) => chunks.push(Buffer.from(chunk)))
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8')
      if (!raw) {
        resolve({})
        return
      }
      try {
        resolve(JSON.parse(raw))
      } catch {
        resolve(raw)
      }
    })
    req.on('error', () => resolve({}))
  })

const menu = (
  id: number,
  parentId: number,
  name: string,
  path: string,
  component: string,
  componentName: string,
  icon: string,
  children: any[] = []
) => ({
  id,
  parentId,
  name,
  path,
  component,
  componentName,
  icon,
  visible: true,
  keepAlive: false,
  alwaysShow: children.length > 0,
  children
})

const menus: any[] = [
  menu(100, 0, '系统管理', '/system', '', 'System', 'ep:setting', [
    menu(200, 100, '用户管理', '/system/user', 'system/user/index', 'SystemUser', 'ep:user'),
    menu(201, 100, '角色管理', '/system/role', 'system/role/index', 'SystemRole', 'ep:avatar'),
    menu(202, 100, '菜单管理', '/system/menu', 'system/menu/index', 'SystemMenu', 'ep:menu'),
    menu(203, 100, '部门管理', '/system/dept', 'system/dept/index', 'SystemDept', 'ep:office-building'),
    menu(204, 100, '岗位管理', '/system/post', 'system/post/index', 'SystemPost', 'ep:postcard'),
    menu(205, 100, '字典管理', '/system/dict', 'system/dict/index', 'SystemDict', 'ep:collection'),
    menu(206, 100, '参数配置', '/system/config', 'infra/config/index', 'SystemConfig', 'ep:tools'),
    menu(207, 100, '通知公告', '/system/notice', 'system/notice/index', 'SystemNotice', 'ep:bell'),
    menu(208, 100, '操作日志', '/system/operate-log', 'system/operate-log/index', 'SystemOperateLog', 'ep:document'),
    menu(209, 100, '登录日志', '/system/login-log', 'system/login-log/index', 'SystemLoginLog', 'ep:list')
  ]),
  menu(300, 0, '基础设施', '/infra', '', 'Infra', 'ep:tools', [
    menu(310, 300, '代码生成', '/infra/codegen', 'infra/codegen/index', 'InfraCodegen', 'ep:code'),
    menu(311, 300, '数据源配置', '/infra/data-source-config', 'infra/data-source-config/index', 'InfraDataSource', 'ep:coin'),
    menu(312, 300, '定时任务', '/infra/job', 'infra/job/index', 'InfraJob', 'ep:timer'),
    menu(313, 300, '文件管理', '/infra/file', 'infra/file/index', 'InfraFile', 'ep:folder'),
    menu(314, 300, '文件配置', '/infra/file-config', 'infra/file-config/index', 'InfraFileConfig', 'ep:setting'),
    menu(315, 300, 'Redis 监控', '/infra/redis', 'infra/redis/index', 'InfraRedis', 'ep:data-analysis'),
    menu(316, 300, '服务器监控', '/infra/server', 'infra/server/index', 'InfraServer', 'ep:monitor'),
    menu(317, 300, 'API 访问日志', '/infra/api-access-log', 'infra/api-access-log/index', 'InfraApiAccessLog', 'ep:connection'),
    menu(318, 300, 'API 错误日志', '/infra/api-error-log', 'infra/api-error-log/index', 'InfraApiErrorLog', 'ep:warning')
  ]),
  menu(400, 0, '商城中心', '/mall', '', 'Mall', 'ep:shop', [
    menu(410, 400, '商品管理', '/mall/product/spu', 'mall/product/spu/index', 'MallProductSpu', 'ep:goods'),
    menu(411, 400, '商品分类', '/mall/product/category', 'mall/product/category/index', 'MallProductCategory', 'ep:files'),
    menu(412, 400, '品牌管理', '/mall/product/brand', 'mall/product/brand/index', 'MallProductBrand', 'ep:star'),
    menu(413, 400, '订单管理', '/mall/trade/order', 'mall/trade/order/index', 'MallTradeOrder', 'ep:list'),
    menu(414, 400, '售后订单', '/mall/trade/after-sale', 'mall/trade/after-sale/index', 'MallTradeAfterSale', 'ep:refresh-left'),
    menu(415, 400, '优惠券', '/mall/promotion/coupon', 'mall/promotion/coupon/index', 'MallCoupon', 'ep:ticket')
  ]),
  menu(500, 0, 'CRM 客户管理', '/crm', '', 'Crm', 'ep:briefcase', [
    menu(510, 500, '客户管理', '/crm/customer', 'crm/customer/index', 'CrmCustomer', 'ep:user'),
    menu(511, 500, '线索管理', '/crm/clue', 'crm/clue/index', 'CrmClue', 'ep:aim'),
    menu(512, 500, '联系人', '/crm/contact', 'crm/contact/index', 'CrmContact', 'ep:phone'),
    menu(513, 500, '商机管理', '/crm/business', 'crm/business/index', 'CrmBusiness', 'ep:trend-charts'),
    menu(514, 500, '合同管理', '/crm/contract', 'crm/contract/index', 'CrmContract', 'ep:document')
  ]),
  menu(600, 0, 'ERP 系统', '/erp', '', 'Erp', 'ep:office-building', [
    menu(610, 600, '销售订单', '/erp/sale/order', 'erp/sale/order/index', 'ErpSaleOrder', 'ep:sell'),
    menu(611, 600, '采购订单', '/erp/purchase/order', 'erp/purchase/order/index', 'ErpPurchaseOrder', 'ep:shopping-cart'),
    menu(612, 600, '库存管理', '/erp/stock/stock', 'erp/stock/stock/index', 'ErpStock', 'ep:box'),
    menu(613, 600, '仓库管理', '/erp/stock/warehouse', 'erp/stock/warehouse/index', 'ErpWarehouse', 'ep:house'),
    menu(614, 600, '产品管理', '/erp/product/product', 'erp/product/product/index', 'ErpProduct', 'ep:goods')
  ]),
  menu(700, 0, '人力资源管理', '/hrm', '', 'Hrm', 'ep:user-filled', [
    menu(710, 700, '员工管理', '/hrm/employee', 'hrm/employee/index', 'HrmEmployee', 'ep:user'),
    menu(711, 700, '招聘候选人', '/hrm/recruit/candidate', 'hrm/recruit/candidate/index', 'HrmCandidate', 'ep:user'),
    menu(712, 700, '考勤打卡', '/hrm/attendance/clock', 'hrm/attendance/clock/index', 'HrmClock', 'ep:clock'),
    menu(713, 700, '薪资记录', '/hrm/salary/month-record', 'hrm/salary/month-record/index', 'HrmSalary', 'ep:money')
  ]),
  menu(800, 0, '仓储管理', '/wms', '', 'Wms', 'ep:box', [
    menu(810, 800, '入库单', '/wms/order/receipt', 'wms/order/receipt/index', 'WmsReceipt', 'ep:bottom'),
    menu(811, 800, '出库单', '/wms/order/shipment', 'wms/order/shipment/index', 'WmsShipment', 'ep:top'),
    menu(812, 800, '物料管理', '/wms/md/item', 'wms/md/item/index', 'WmsItem', 'ep:goods'),
    menu(813, 800, '仓库管理', '/wms/md/warehouse', 'wms/md/warehouse/index', 'WmsWarehouse', 'ep:house')
  ]),
  menu(900, 0, '流程管理', '/bpm', '', 'Bpm', 'ep:connection', [
    menu(910, 900, '流程实例', '/bpm/process-instance', 'bpm/process-instance/index', 'BpmProcessInstance', 'ep:share'),
    menu(911, 900, '请假申请', '/bpm/oa/leave', 'bpm/oa/leave/index', 'BpmOaLeave', 'ep:calendar')
  ])
]

const permissionInfo = {
  user: {
    id: 1,
    nickname: '超级管理员',
    avatar: '',
    deptId: 100,
    username: 'admin',
    email: 'admin@yudao.cn'
  },
  roles: ['super_admin'],
  permissions: ['*:*:*'],
  menus
}

const tokenInfo = () => ({
  accessToken: 'mock-access-token',
  refreshToken: 'mock-refresh-token',
  userId: 1,
  expiresTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
})

const dictOptions = (dictType: string) => {
  if (/common_status|job_status|login_result|send_status|receive_status|process_status/.test(dictType)) {
    return [
      { value: '0', label: '正常', colorType: 'success' },
      { value: '1', label: '停用', colorType: 'danger' }
    ]
  }
  if (/boolean/.test(dictType)) {
    return [
      { value: 'true', label: '是', colorType: 'success' },
      { value: 'false', label: '否', colorType: 'info' }
    ]
  }
  if (/sex/.test(dictType)) {
    return [
      { value: '0', label: '男', colorType: 'primary' },
      { value: '1', label: '女', colorType: 'danger' },
      { value: '2', label: '未知', colorType: 'info' }
    ]
  }
  if (/user_type/.test(dictType)) {
    return [
      { value: '1', label: '管理员', colorType: 'primary' },
      { value: '2', label: '会员', colorType: 'success' }
    ]
  }
  if (/terminal/.test(dictType)) {
    return [
      { value: '1', label: 'PC', colorType: 'primary' },
      { value: '2', label: '移动端', colorType: 'success' },
      { value: '3', label: '小程序', colorType: 'warning' }
    ]
  }
  if (/status|result|type|scope|mode|way|biz|scene|storage|level|urgency/.test(dictType)) {
    return [
      { value: '0', label: '选项一', colorType: 'primary' },
      { value: '1', label: '选项二', colorType: 'success' },
      { value: '2', label: '选项三', colorType: 'warning' }
    ]
  }
  return [
    { value: '0', label: '演示项一', colorType: 'primary' },
    { value: '1', label: '演示项二', colorType: 'success' }
  ]
}

const allDictData = Object.values(DICT_TYPE).flatMap((dictType) =>
  dictOptions(dictType).map((option, index) => ({
    dictType,
    value: option.value,
    label: option.label,
    colorType: option.colorType,
    cssClass: ''
  }))
)

const makeRecord = (path: string, index: number, seed: number) => {
  const id = ((seed + index * 37) % 9000) + 100
  const seq = index + 1
  const base: any = {
    id,
    name: `演示名称 ${seq}`,
    sort: seq,
    status: index % 9 === 0 ? 1 : 0,
    remark: `这是 mock 演示数据 ${seq}`,
    createTime: time(seed % 30),
    updateTime: time((seed % 20) + 1),
    creator: 'admin',
    updater: 'admin'
  }

  if (/system\/user|\/user\//.test(path)) {
    return {
      ...base,
      username: `demo${seq}`,
      nickname: `演示用户 ${seq}`,
      deptId: 100 + (index % 3),
      deptName: pick(['技术部', '产品部', '运营部'], index),
      postIds: [1 + (index % 3)],
      email: `demo${seq}@yudao.cn`,
      mobile: `1380000${String(seq).padStart(4, '0')}`,
      sex: index % 3,
      avatar: '',
      loginIp: `10.0.0.${(index % 200) + 1}`,
      loginDate: time(index % 7)
    }
  }
  if (/role/.test(path)) {
    return {
      ...base,
      name: `演示角色 ${seq}`,
      code: `demo_role_${seq}`,
      dataScope: index % 4,
      type: index % 2,
      menuIds: [200, 201, 202, 203, 210],
      remark: `角色演示数据 ${seq}`
    }
  }
  if (/menu/.test(path)) {
    return {
      ...base,
      parentId: 0,
      name: `演示菜单 ${seq}`,
      path: `/demo/${seq}`,
      component: `demo/${seq}/index`,
      componentName: `Demo${seq}`,
      icon: 'ep:menu',
      visible: true,
      keepAlive: false,
      menuType: 2,
      type: 2,
      permission: `demo:${seq}:list`,
      children: []
    }
  }
  if (/dept/.test(path)) {
    return {
      ...base,
      parentId: index === 0 ? 0 : 100,
      name: `演示部门 ${seq}`,
      leader: `负责人 ${seq}`,
      phone: `1390000${String(seq).padStart(4, '0')}`,
      email: `dept${seq}@yudao.cn`
    }
  }
  if (/post/.test(path)) {
    return { ...base, name: `演示岗位 ${seq}`, code: `demo_post_${seq}` }
  }
  if (/dict-type/.test(path)) {
    return {
      ...base,
      name: `演示字典 ${seq}`,
      type: `demo_dict_${seq}`,
      status: index % 7 === 0 ? 1 : 0
    }
  }
  if (/dict-data/.test(path)) {
    const dictType = pick(['common_status', 'system_user_sex', 'infra_job_status'], index)
    const option = dictOptions(dictType)[index % 2]
    return {
      ...base,
      dictType,
      label: option.label,
      value: option.value,
      sort: seq,
      colorType: option.colorType,
      cssClass: ''
    }
  }
  if (/config/.test(path)) {
    return {
      ...base,
      category: index % 2 === 0 ? '业务配置' : '系统配置',
      name: `演示配置 ${seq}`,
      key: `demo.config.${seq}`,
      value: `demo-value-${seq}`,
      visible: index % 2 === 0 ? 'true' : 'false',
      type: index % 2,
      dataType: index % 3
    }
  }
  if (/notice/.test(path)) {
    return {
      ...base,
      title: `演示公告 ${seq}`,
      type: index % 2,
      content: `<p>这是一条 mock 演示公告 ${seq}</p>`,
      status: index % 8 === 0 ? 1 : 0
    }
  }
  if (/log/.test(path)) {
    return {
      ...base,
      username: `demo${seq}`,
      userNickname: `演示用户 ${seq}`,
      module: pick(['用户管理', '角色管理', '商品管理', '订单管理'], index),
      operation: pick(['查询', '新增', '修改', '删除'], index),
      requestMethod: pick(['GET', 'POST', 'PUT', 'DELETE'], index),
      requestUrl: `/admin-api/demo/${seq}`,
      userIp: `10.0.0.${(index % 200) + 1}`,
      userAgent: 'Mozilla/5.0 Mock Demo Browser',
      duration: (seed + index * 13) % 800,
      success: index % 10 !== 0
    }
  }
  if (/codegen/.test(path)) {
    return {
      ...base,
      tableName: `demo_table_${seq}`,
      tableComment: `演示数据表 ${seq}`,
      moduleName: 'demo',
      businessName: `demo${seq}`,
      className: `Demo${seq}`,
      classComment: `演示数据表 ${seq}`,
      author: 'admin',
      templateType: index % 2,
      frontType: index % 3,
      scene: index % 2,
      dataSourceConfigId: 1
    }
  }
  if (/job/.test(path)) {
    return {
      ...base,
      name: `演示任务 ${seq}`,
      handlerName: `demoHandler${seq}`,
      handlerParam: `{"id":${seq}}`,
      cronExpression: '0 0/5 * * * ?',
      status: index % 6 === 0 ? 1 : 0,
      nextRunTime: time(-1)
    }
  }
  if (/file/.test(path)) {
    return {
      ...base,
      name: `演示文件 ${seq}.png`,
      path: `/mock/demo-${seq}.png`,
      url: `https://example.com/mock/demo-${seq}.png`,
      type: 'image/png',
      size: 1024 + ((seed + index) % 9000)
    }
  }
  if (/product|spu|sku|goods/.test(path)) {
    return {
      ...base,
      name: `演示商品 ${seq}`,
      spuCode: `SPU${String(seq).padStart(6, '0')}`,
      categoryId: 100 + (index % 4),
      brandId: 1 + (index % 3),
      price: 99 + ((seed + index * 17) % 900),
      marketPrice: 199 + ((seed + index * 17) % 900),
      stock: 50 + ((seed + index * 7) % 300),
      salesCount: (seed + index * 23) % 1000,
      picUrl: '',
      status: index % 8 === 0 ? 1 : 0
    }
  }
  if (/order|contract/.test(path)) {
    return {
      ...base,
      name: `演示订单 ${seq}`,
      orderNo: `NO${String(seed + index).padStart(8, '0')}`,
      customerName: `客户 ${seq}`,
      totalAmount: 1000 + ((seed + index * 53) % 9000),
      status: index % 5,
      payStatus: index % 3
    }
  }
  if (/customer|clue|contact|business/.test(path)) {
    return {
      ...base,
      name: `演示客户 ${seq}`,
      contact: `联系人 ${seq}`,
      mobile: `1370000${String(seq).padStart(4, '0')}`,
      industry: pick(['互联网', '制造业', '教育培训', '零售'], index),
      level: index % 4,
      ownerUserId: 1 + (index % 3)
    }
  }
  if (/employee|salary|attendance/.test(path)) {
    return {
      ...base,
      username: `employee${seq}`,
      nickname: `演示员工 ${seq}`,
      deptId: 100 + (index % 3),
      post: pick(['开发工程师', '产品经理', '运营专员'], index),
      mobile: `1360000${String(seq).padStart(4, '0')}`,
      email: `employee${seq}@yudao.cn`,
      status: index % 9 === 0 ? 1 : 0
    }
  }
  if (/statistics|chart|analysis/.test(path)) {
    return {
      ...base,
      date: time(index),
      value: 100 + ((seed + index * 29) % 900),
      count: 20 + ((seed + index * 11) % 180),
      amount: 1000 + ((seed + index * 71) % 9000)
    }
  }
  return {
    ...base,
    code: `DEMO${String(seq).padStart(4, '0')}`,
    title: `演示数据 ${seq}`,
    description: `这是接口 ${path} 的 mock 演示数据`,
    type: index % 4,
    visible: index % 2 === 0
  }
}

const decorateMenu = (items: any[], index = 0): any[] =>
  items.map((item, itemIndex) => ({
    ...item,
    sort: index + itemIndex + 1,
    status: 0,
    menuType: item.children?.length ? 1 : 2,
    type: item.children?.length ? 1 : 2,
    permission: item.children?.length ? '' : `${item.path?.replace(/\//g, ':').replace(/^:/, '') || 'demo'}:list`,
    children: item.children?.length ? decorateMenu(item.children, index + itemIndex + 1) : undefined
  }))

const deptTree = () => [
  {
    id: 100,
    parentId: 0,
    name: '哈希源码',
    sort: 1,
    leader: '哈希',
    phone: '13800000000',
    email: 'admin@yudao.cn',
    status: 0,
    children: [
      { id: 101, parentId: 100, name: '技术部', sort: 1, leader: '张三', phone: '13800000001', email: 'tech@yudao.cn', status: 0 },
      { id: 102, parentId: 100, name: '产品部', sort: 2, leader: '李四', phone: '13800000002', email: 'product@yudao.cn', status: 0 },
      {
        id: 103,
        parentId: 100,
        name: '运营部',
        sort: 3,
        leader: '王五',
        phone: '13800000003',
        email: 'operation@yudao.cn',
        status: 0,
        children: [
          { id: 104, parentId: 103, name: '内容运营组', sort: 1, leader: '赵六', phone: '13800000004', email: 'content@yudao.cn', status: 0 }
        ]
      }
    ]
  }
]

const areaTree = () => [
  {
    id: 1,
    parentId: 0,
    name: '北京市',
    children: [
      { id: 11, parentId: 1, name: '朝阳区' },
      { id: 12, parentId: 1, name: '海淀区' }
    ]
  },
  {
    id: 2,
    parentId: 0,
    name: '浙江省',
    children: [
      { id: 21, parentId: 2, name: '杭州市' },
      { id: 22, parentId: 2, name: '宁波市' }
    ]
  }
]

const matchesQuery = (record: any, query: URLSearchParams) => {
  for (const [key, value] of query.entries()) {
    if (!value || ['pageNo', 'pageSize', 'ids', 'dictType', 'createTime'].includes(key)) {
      continue
    }
    if (!(key in record)) {
      continue
    }
    const actual = String(record[key] ?? '')
    if (actual !== value && !actual.toLowerCase().includes(value.toLowerCase())) {
      return false
    }
  }
  return true
}

const paginate = (path: string, query: URLSearchParams, seed: number): MockResult => {
  const totalCount = 24 + (seed % 47)
  const pageNo = Math.max(1, Number(query.get('pageNo') ?? 1) || 1)
  const pageSize = Math.max(1, Number(query.get('pageSize') ?? 10) || 10)
  const all = Array.from({ length: totalCount }, (_, index) => makeRecord(path, index, seed))
  const filtered = all.filter((record) => matchesQuery(record, query))
  const start = (pageNo - 1) * pageSize
  return ok({
    list: filtered.slice(start, start + pageSize),
    total: filtered.length
  })
}

const listResult = (path: string, query: URLSearchParams, seed: number): MockResult => {
  const ids = query.get('ids')
  if (ids) {
    return ok(ids.split(',').filter(Boolean).map((value, index) => makeRecord(path, Number(value) || index, seed)))
  }
  const count = 8 + (seed % 12)
  return ok(Array.from({ length: count }, (_, index) => makeRecord(path, index, seed)))
}

const detailResult = (path: string, query: URLSearchParams, seed: number): MockResult => {
  const rawId = query.get('id') ?? query.get('dictCode') ?? '1'
  const id = Number(rawId) || 1
  const record = makeRecord(path, id % 20, seed)
  return ok({ ...record, id })
}

const resolve = (ctx: MockContext): MockResult => {
  const { method, path, query, body } = ctx
  const seed = hash(path)

  if (method === 'OPTIONS') {
    return { status: 204, headers: { Allow: 'GET,POST,PUT,DELETE,OPTIONS' } }
  }

  if (path === '/system/auth/login' || path === '/system/auth/sms-login' || path === '/system/auth/register' || path === '/system/auth/social-login') {
    return ok(tokenInfo())
  }
  if (path === '/system/auth/refresh-token') {
    return ok(tokenInfo())
  }
  if (path === '/system/auth/get-permission-info') {
    return ok(permissionInfo)
  }
  if (path === '/system/auth/logout') {
    return ok(true)
  }
  if (path === '/system/auth/create-qrcode') {
    return ok({ qrcodeId: 'mock-qrcode', secret: 'mock-secret', qrContent: 'mock-qr-content', expiresIn: 300 })
  }
  if (path === '/system/auth/qrcode-login') {
    return ok({ status: 2, login: tokenInfo() })
  }
  if (path === '/system/auth/send-sms-code' || path === '/system/auth/reset-password') {
    return ok(true)
  }
  if (path === '/system/auth/social-auth-redirect') {
    return ok('')
  }
  if (path === '/system/tenant/get-id-by-name') {
    return ok(1)
  }
  if (path === '/system/tenant/get-by-website') {
    return ok({
      id: 1,
      name: '哈希源码',
      contactName: '哈希',
      contactMobile: '13800000000',
      status: 0,
      websites: 'localhost',
      packageId: 1,
      expireTime: time(-365),
      accountCount: 999,
      createTime: time(365)
    })
  }
  if (path === '/system/tenant/simple-list') {
    return ok([
      {
        id: 1,
        name: '哈希源码',
        contactName: '哈希',
        contactMobile: '13800000000',
        status: 0,
        websites: 'localhost',
        packageId: 1,
        expireTime: time(-365),
        accountCount: 999,
        createTime: time(365)
      }
    ])
  }
  if (path === '/system/captcha/get') {
    return ok({ id: 'mock-captcha', img: '', slideImage: '', backgroundImage: '' })
  }
  if (path === '/system/captcha/check') {
    return ok({ captchaVerification: 'mock-captcha-verification' })
  }

  if (path === '/system/dict-data/simple-list') {
    const dictType = query.get('dictType')
    return ok(dictType ? dictOptions(dictType).map((item) => ({ dictType, ...item, cssClass: '' })) : allDictData)
  }
  if (path === '/system/dict-data/list') {
    const dictType = query.get('dictType') || 'common_status'
    return ok(
      dictOptions(dictType).map((item, index) => ({
        id: 1000 + index,
        dictType,
        dictLabel: item.label,
        dictValue: item.value,
        dictSort: index + 1,
        colorType: item.colorType,
        cssClass: '',
        status: 0,
        remark: ''
      }))
    )
  }
  if (path === '/system/dict-type/simple-list') {
    return ok(Object.values(DICT_TYPE).slice(0, 100).map((type, index) => ({ id: index + 1, name: type, type })))
  }
  if (path === '/system/menu/list') {
    return ok(decorateMenu(menus))
  }
  if (path === '/system/dept/list') {
    return ok(deptTree())
  }
  if (path === '/system/area/list' || path === '/system/area/tree') {
    return ok(areaTree())
  }
  if (path === '/system/user/simple-list' || path === '/system/user/list-by-nickname') {
    return ok(Array.from({ length: 12 }, (_, index) => makeRecord(path, index, seed)))
  }
  if (path === '/system/user/get-simple') {
    return ok(makeRecord(path, Number(query.get('id')) || 1, seed))
  }
  if (path === '/system/permission/list-user-roles') {
    return ok([1, 2])
  }
  if (path === '/system/permission/list-role-menus') {
    return ok([200, 201, 202, 203, 204, 205, 206, 310, 312])
  }
  if (path === '/system/dept/simple-list') {
    return ok([
      { id: 100, name: '哈希源码', parentId: 0 },
      { id: 101, name: '技术部', parentId: 100 },
      { id: 102, name: '产品部', parentId: 100 },
      { id: 103, name: '运营部', parentId: 100 }
    ])
  }
  if (path === '/system/menu/simple-list') {
    return ok(decorateMenu(menus))
  }
  if (path === '/infra/config/get-value-by-key') {
    return ok('mock-config-value')
  }
  if (path === '/infra/codegen/detail') {
    const tableId = Number(query.get('tableId') ?? query.get('id') ?? 1) || 1
    const table = makeRecord('/infra/codegen/table/page', tableId % 20, seed)
    return ok({
      table,
      columns: Array.from({ length: 8 }, (_, index) => ({
        id: tableId * 100 + index,
        tableId,
        columnName: `column_${index + 1}`,
        dataType: index % 2 === 0 ? 'varchar' : 'int',
        columnComment: `演示字段 ${index + 1}`,
        nullable: index % 3 === 0,
        primaryKey: index === 0,
        ordinalPosition: index + 1,
        javaType: index % 2 === 0 ? 'String' : 'Integer',
        javaField: `field${index + 1}`,
        dictType: '',
        htmlType: index % 2 === 0 ? 'input' : 'select',
        createOperation: true,
        updateOperation: true,
        listOperation: true,
        listOperationCondition: '=',
        listOperationResult: true,
        createTime: time(10)
      }))
    })
  }
  if (path === '/infra/codegen/preview') {
    return ok([
      {
        filePath: `src/views/${pick(['demo', 'system', 'infra'], seed)}/index.vue`,
        code: '<template>\n  <div>Mock 生成代码示例</div>\n</template>\n'
      }
    ])
  }

  if (/export-excel|get-import-template|export/.test(path)) {
    return {
      raw: 'ID,名称,状态\n1,演示数据一,正常\n2,演示数据二,停用\n',
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="mock-export-${Date.now()}.csv"`
      }
    }
  }
  if (/\/infra\/file\/upload/.test(path)) {
    return ok('https://example.com/mock/upload.png')
  }
  if (/\/infra\/file\/download/.test(path)) {
    return {
      raw: 'mock file content',
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Content-Disposition': 'attachment; filename="mock-file.txt"'
      }
    }
  }

  if (method === 'GET') {
    if (/\/page$/.test(path)) {
      return paginate(path, query, seed)
    }
    if (/\/list$|\/list-all$|\/tree$|\/simple-list$/.test(path)) {
      return listResult(path, query, seed)
    }
    if (/\/get$|\/detail$|\/info$|\/monitor$|\/statistics$|\/chart$/.test(path)) {
      return detailResult(path, query, seed)
    }
    return detailResult(path, query, seed)
  }

  if (method === 'POST') {
    if (/\/create$|\/add$|\/import$/.test(path)) {
      return ok(body?.id ?? Date.now() % 100000)
    }
    return ok(true)
  }
  if (method === 'PUT' || method === 'PATCH' || method === 'DELETE') {
    return ok(true)
  }

  return fail(500, `未处理的 mock 请求：${method} ${path}`)
}

const send = (res: ServerResponse, result: MockResult) => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
    ...result.headers
  }
  res.writeHead(result.status ?? 200, headers)
  res.end(result.raw ?? JSON.stringify(result.data ?? ''))
}

export const createMockPlugin = (): Plugin => ({
  name: 'yudao-mock-api',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      const url = req.url ?? ''
      if (!url.startsWith('/admin-api')) {
        next()
        return
      }

      const parsed = new URL(url, 'http://localhost')
      const path = parsed.pathname.replace(/^\/admin-api/, '') || '/'
      const body = await readBody(req)
      const method = (req.method ?? 'GET').toUpperCase() as Method

      try {
        send(res, resolve({ method, path, query: parsed.searchParams, body, req, res }))
      } catch (error) {
        send(res, fail(500, `Mock 服务异常：${(error as Error).message}`))
      }
    })
  }
})
