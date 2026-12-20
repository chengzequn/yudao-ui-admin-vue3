(function () {
  if (window.__HASH_MOCK_INSTALLED__) return
  window.__HASH_MOCK_INSTALLED__ = true

  var ok = function (data) {
    return { data: { code: 0, msg: '', data: data } }
  }
  var hash = function (value) {
    var result = 0
    for (var i = 0; i < value.length; i++) result = (result * 31 - value.charCodeAt(i)) | 0
    return Math.abs(result)
  }
  var time = function (offsetDays) {
    return new Date(Date.now() - (offsetDays || 0) * 86400000)
      .toISOString()
      .replace('T', ' ')
      .slice(0, 19)
  }
  var pick = function (items, seed) {
    return items[seed % items.length]
  }

  function menu(id, parentId, name, path, component, componentName, icon, children) {
    return {
      id: id,
      parentId: parentId,
      name: name,
      path: path,
      component: component,
      componentName: componentName,
      icon: icon,
      visible: true,
      keepAlive: false,
      alwaysShow: !!(children && children.length),
      children: children || []
    }
  }

  var menus = [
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

  var permissionInfo = {
    user: {
      id: 1,
      nickname: '超级管理员',
      avatar: '',
      deptId: 100,
      username: 'admin',
      email: 'admin@hash.cn'
    },
    roles: ['super_admin'],
    permissions: ['*:*:*'],
    menus: menus
  }

  var tokenInfo = function () {
    return {
      accessToken: 'hash-mock-access-token',
      refreshToken: 'hash-mock-refresh-token',
      userId: 1,
      expiresTime: new Date(Date.now() + 604800000).toISOString()
    }
  }

  var dictTypes = [
    'common_status', 'user_type', 'system_user_sex', 'system_menu_type', 'system_data_scope',
    'system_notice_type', 'system_login_type', 'system_login_result', 'infra_boolean_string',
    'infra_job_status', 'infra_job_log_status', 'infra_config_type', 'infra_codegen_template_type',
    'infra_codegen_front_type', 'infra_codegen_scene', 'infra_file_storage', 'infra_operate_type',
    'product_spu_status', 'trade_order_status', 'crm_customer_level', 'oa_leave_type',
    'hrm_employee_status', 'pay_order_status', 'mp_message_type'
  ]

  var dictOptions = function (type) {
    if (/common_status|job_status|login_result|send_status|receive_status|process_status/.test(type)) {
      return [
        { value: '0', label: '正常', colorType: 'success' },
        { value: '1', label: '停用', colorType: 'danger' }
      ]
    }
    if (/boolean/.test(type)) {
      return [
        { value: 'true', label: '是', colorType: 'success' },
        { value: 'false', label: '否', colorType: 'info' }
      ]
    }
    if (/sex/.test(type)) {
      return [
        { value: '0', label: '男', colorType: 'primary' },
        { value: '1', label: '女', colorType: 'danger' },
        { value: '2', label: '未知', colorType: 'info' }
      ]
    }
    if (/user_type/.test(type)) {
      return [
        { value: '1', label: '管理员', colorType: 'primary' },
        { value: '2', label: '会员', colorType: 'success' }
      ]
    }
    return [
      { value: '0', label: '选项一', colorType: 'primary' },
      { value: '1', label: '选项二', colorType: 'success' },
      { value: '2', label: '选项三', colorType: 'warning' }
    ]
  }

  var allDictData = dictTypes.reduce(function (all, type) {
    return all.concat(
      dictOptions(type).map(function (option) {
        return {
          dictType: type,
          value: option.value,
          label: option.label,
          colorType: option.colorType,
          cssClass: ''
        }
      })
    )
  }, [])

  var decorateMenu = function (items) {
    return items.map(function (item) {
      return {
        id: item.id,
        parentId: item.parentId,
        name: item.name,
        path: item.path,
        component: item.component,
        componentName: item.componentName,
        icon: item.icon,
        visible: item.visible,
        keepAlive: item.keepAlive,
        alwaysShow: item.alwaysShow,
        status: 0,
        type: item.children && item.children.length ? 1 : 2,
        menuType: item.children && item.children.length ? 1 : 2,
        permission: item.children && item.children.length ? '' : (item.path || 'demo').replace(/\//g, ':') + ':list',
        children: item.children && item.children.length ? decorateMenu(item.children) : undefined
      }
    })
  }

  function makeRecord(path, index, seed) {
    var id = ((seed + index * 37) % 9000) + 100
    var seq = index + 1
    var base = {
      id: id,
      name: '演示名称 ' + seq,
      sort: seq,
      status: index % 9 === 0 ? 1 : 0,
      remark: '这是 mock 演示数据 ' + seq,
      createTime: time(seed % 30),
      updateTime: time((seed % 20) + 1),
      creator: 'admin',
      updater: 'admin'
    }

    if (/system\/user|\/user\//.test(path)) {
      return Object.assign(base, {
        username: 'demo' + seq,
        nickname: '演示用户 ' + seq,
        deptId: 100 + (index % 3),
        deptName: pick(['技术部', '产品部', '运营部'], index),
        postIds: [1 + (index % 3)],
        email: 'demo' + seq + '@hash.cn',
        mobile: '1380000' + String(seq).padStart(4, '0'),
        sex: index % 3,
        avatar: '',
        loginIp: '10.0.0.' + ((index % 200) + 1),
        loginDate: time(index % 7)
      })
    }
    if (/role/.test(path)) {
      return Object.assign(base, {
        name: '演示角色 ' + seq,
        code: 'demo_role_' + seq,
        dataScope: index % 4,
        type: index % 2,
        menuIds: [200, 201, 202, 203, 210],
        remark: '角色演示数据 ' + seq
      })
    }
    if (/menu/.test(path)) {
      return Object.assign(base, {
        parentId: 0,
        name: '演示菜单 ' + seq,
        path: '/demo/' + seq,
        component: 'demo/' + seq + '/index',
        componentName: 'Demo' + seq,
        icon: 'ep:menu',
        visible: true,
        keepAlive: false,
        menuType: 2,
        type: 2,
        permission: 'demo:' + seq + ':list',
        children: []
      })
    }
    if (/dept/.test(path)) {
      return Object.assign(base, {
        parentId: index === 0 ? 0 : 100,
        name: '演示部门 ' + seq,
        leader: '负责人 ' + seq,
        phone: '1390000' + String(seq).padStart(4, '0'),
        email: 'dept' + seq + '@hash.cn'
      })
    }
    if (/post/.test(path)) {
      return Object.assign(base, { name: '演示岗位 ' + seq, code: 'demo_post_' + seq })
    }
    if (/dict-type/.test(path)) {
      return Object.assign(base, { name: '演示字典 ' + seq, type: 'demo_dict_' + seq })
    }
    if (/dict-data/.test(path)) {
      var dictType = pick(dictTypes, index)
      var option = dictOptions(dictType)[index % 2]
      return Object.assign(base, {
        dictType: dictType,
        label: option.label,
        value: option.value,
        colorType: option.colorType,
        cssClass: ''
      })
    }
    if (/config/.test(path)) {
      return Object.assign(base, {
        category: index % 2 === 0 ? '业务配置' : '系统配置',
        name: '演示配置 ' + seq,
        key: 'demo.config.' + seq,
        value: 'demo-value-' + seq,
        visible: index % 2 === 0 ? 'true' : 'false',
        type: index % 2
      })
    }
    if (/notice/.test(path)) {
      return Object.assign(base, {
        title: '演示公告 ' + seq,
        type: index % 2,
        content: '<p>这是一条 mock 演示公告 ' + seq + '</p>'
      })
    }
    if (/log/.test(path)) {
      return Object.assign(base, {
        username: 'demo' + seq,
        userNickname: '演示用户 ' + seq,
        module: pick(['用户管理', '角色管理', '商品管理', '订单管理'], index),
        operation: pick(['查询', '新增', '修改', '删除'], index),
        requestMethod: pick(['GET', 'POST', 'PUT', 'DELETE'], index),
        requestUrl: '/admin-api/demo/' + seq,
        userIp: '10.0.0.' + ((index % 200) + 1),
        userAgent: 'Mozilla/5.0 Hash Mock Browser',
        duration: (seed + index * 13) % 800,
        success: index % 10 !== 0
      })
    }
    if (/codegen/.test(path)) {
      return Object.assign(base, {
        tableName: 'demo_table_' + seq,
        tableComment: '演示数据表 ' + seq,
        moduleName: 'demo',
        businessName: 'demo' + seq,
        className: 'Demo' + seq,
        classComment: '演示数据表 ' + seq,
        author: 'admin',
        templateType: index % 2,
        frontType: index % 3,
        scene: index % 2,
        dataSourceConfigId: 1
      })
    }
    if (/job/.test(path)) {
      return Object.assign(base, {
        name: '演示任务 ' + seq,
        handlerName: 'demoHandler' + seq,
        handlerParam: '{"id":' + seq + '}',
        cronExpression: '0 0/5 * * * ?',
        nextRunTime: time(-1)
      })
    }
    if (/file/.test(path)) {
      return Object.assign(base, {
        name: '演示文件 ' + seq + '.png',
        path: '/mock/demo-' + seq + '.png',
        url: 'https://example.com/mock/demo-' + seq + '.png',
        type: 'image/png',
        size: 1024 + ((seed + index) % 9000)
      })
    }
    if (/product|spu|sku|goods/.test(path)) {
      return Object.assign(base, {
        name: '演示商品 ' + seq,
        spuCode: 'SPU' + String(seq).padStart(6, '0'),
        categoryId: 100 + (index % 4),
        brandId: 1 + (index % 3),
        price: 99 + ((seed + index * 17) % 900),
        marketPrice: 199 + ((seed + index * 17) % 900),
        stock: 50 + ((seed + index * 7) % 300),
        salesCount: (seed + index * 23) % 1000,
        picUrl: ''
      })
    }
    if (/order|contract/.test(path)) {
      return Object.assign(base, {
        name: '演示订单 ' + seq,
        orderNo: 'NO' + String(seed + index).padStart(8, '0'),
        customerName: '客户 ' + seq,
        totalAmount: 1000 + ((seed + index * 53) % 9000),
        status: index % 5
      })
    }
    if (/customer|clue|contact|business/.test(path)) {
      return Object.assign(base, {
        name: '演示客户 ' + seq,
        contact: '联系人 ' + seq,
        mobile: '1370000' + String(seq).padStart(4, '0'),
        industry: pick(['互联网', '制造业', '教育培训', '零售'], index),
        level: index % 4,
        ownerUserId: 1 + (index % 3)
      })
    }
    if (/employee|salary|attendance/.test(path)) {
      return Object.assign(base, {
        username: 'employee' + seq,
        nickname: '演示员工 ' + seq,
        deptId: 100 + (index % 3),
        post: pick(['开发工程师', '产品经理', '运营专员'], index),
        mobile: '1360000' + String(seq).padStart(4, '0'),
        email: 'employee' + seq + '@hash.cn'
      })
    }
    return Object.assign(base, {
      code: 'DEMO' + String(seq).padStart(4, '0'),
      title: '演示数据 ' + seq,
      description: '这是接口 ' + path + ' 的 mock 演示数据',
      type: index % 4,
      visible: index % 2 === 0
    })
  }

  function resolve(method, rawUrl, body) {
    var parsed = new URL(rawUrl, location.href)
    var pathname = parsed.pathname
    var marker = pathname.indexOf('/admin-api')
    var path = marker >= 0 ? pathname.slice(marker + '/admin-api'.length) : pathname.replace(/^.*?admin-api/, '')
    if (!path) path = '/'
    if (path.charAt(0) !== '/') path = '/' + path
    var query = parsed.searchParams
    var seed = hash(path)

    if (path === '/system/auth/login' || path === '/system/auth/sms-login' ||
        path === '/system/auth/register' || path === '/system/auth/social-login' ||
        path === '/system/auth/refresh-token') {
      return ok(tokenInfo())
    }
    if (path === '/system/auth/get-permission-info') return ok(permissionInfo)
    if (path === '/system/auth/logout' || path === '/system/auth/send-sms-code' ||
        path === '/system/auth/reset-password') return ok(true)
    if (path === '/system/auth/create-qrcode') {
      return ok({ qrcodeId: 'hash-qrcode', secret: 'hash-secret', qrContent: 'hash-qr-content', expiresIn: 300 })
    }
    if (path === '/system/auth/qrcode-login') return ok({ status: 2, login: tokenInfo() })
    if (path === '/system/auth/social-auth-redirect') return ok('')
    if (path === '/system/tenant/get-id-by-name') return ok(1)
    if (path === '/system/tenant/get-by-website') {
      return ok({ id: 1, name: '哈希源码', contactName: '哈希', contactMobile: '13800000000', status: 0, websites: location.host, packageId: 1, accountCount: 999, createTime: time(365) })
    }
    if (path === '/system/tenant/simple-list') {
      return ok([{ id: 1, name: '哈希源码', contactName: '哈希', contactMobile: '13800000000', status: 0, websites: location.host, packageId: 1, accountCount: 999, createTime: time(365) }])
    }
    if (path === '/system/captcha/get') return ok({ id: 'hash-captcha', img: '', slideImage: '', backgroundImage: '' })
    if (path === '/system/captcha/check') return ok({ captchaVerification: 'hash-captcha-verification' })

    if (path === '/system/dict-data/simple-list') {
      var dictType = query.get('dictType')
      return ok(dictType ? dictOptions(dictType).map(function (item) {
        return { dictType: dictType, value: item.value, label: item.label, colorType: item.colorType, cssClass: '' }
      }) : allDictData)
    }
    if (path === '/system/dict-data/list') {
      var type = query.get('dictType') || 'common_status'
      return ok(dictOptions(type).map(function (item, index) {
        return {
          id: 1000 + index,
          dictType: type,
          dictLabel: item.label,
          dictValue: item.value,
          dictSort: index + 1,
          colorType: item.colorType,
          cssClass: '',
          status: 0,
          remark: ''
        }
      }))
    }
    if (path === '/system/dict-type/simple-list') {
      return ok(dictTypes.map(function (type, index) { return { id: index + 1, name: type, type: type } }))
    }
    if (path === '/system/menu/list' || path === '/system/menu/simple-list') return ok(decorateMenu(menus))
    if (path === '/system/permission/list-user-roles') return ok([1, 2])
    if (path === '/system/permission/list-role-menus') return ok([200, 201, 202, 203, 204, 205, 206, 310, 312])
    if (path === '/system/dept/simple-list') {
      return ok([
        { id: 100, name: '哈希源码', parentId: 0 },
        { id: 101, name: '技术部', parentId: 100 },
        { id: 102, name: '产品部', parentId: 100 },
        { id: 103, name: '运营部', parentId: 100 }
      ])
    }
    if (path === '/system/dept/list') {
      return ok([{ id: 100, parentId: 0, name: '哈希源码', sort: 1, leader: '哈希', phone: '13800000000', email: 'admin@hash.cn', status: 0, children: [
        { id: 101, parentId: 100, name: '技术部', sort: 1, leader: '张三', phone: '13800000001', email: 'tech@hash.cn', status: 0 },
        { id: 102, parentId: 100, name: '产品部', sort: 2, leader: '李四', phone: '13800000002', email: 'product@hash.cn', status: 0 },
        { id: 103, parentId: 100, name: '运营部', sort: 3, leader: '王五', phone: '13800000003', email: 'operation@hash.cn', status: 0 }
      ] }])
    }
    if (path === '/system/area/list' || path === '/system/area/tree') {
      return ok([
        { id: 1, parentId: 0, name: '北京市', children: [{ id: 11, parentId: 1, name: '朝阳区' }, { id: 12, parentId: 1, name: '海淀区' }] },
        { id: 2, parentId: 0, name: '浙江省', children: [{ id: 21, parentId: 2, name: '杭州市' }, { id: 22, parentId: 2, name: '宁波市' }] }
      ])
    }
    if (path === '/system/user/simple-list' || path === '/system/user/list-by-nickname') {
      return ok(Array.from({ length: 12 }, function (_, index) { return makeRecord(path, index, seed) }))
    }
    if (path === '/system/user/get-simple') return ok(makeRecord(path, Number(query.get('id')) || 1, seed))
    if (path === '/infra/config/get-value-by-key') return ok('hash-mock-config-value')
    if (path === '/infra/codegen/detail') {
      var tableId = Number(query.get('tableId') || query.get('id') || 1) || 1
      return ok({
        table: makeRecord('/infra/codegen/table/page', tableId % 20, seed),
        columns: Array.from({ length: 8 }, function (_, index) {
          return {
            id: tableId * 100 + index,
            tableId: tableId,
            columnName: 'column_' + (index + 1),
            dataType: index % 2 === 0 ? 'varchar' : 'int',
            columnComment: '演示字段 ' + (index + 1),
            nullable: index % 3 === 0,
            primaryKey: index === 0,
            ordinalPosition: index + 1,
            javaType: index % 2 === 0 ? 'String' : 'Integer',
            javaField: 'field' + (index + 1),
            dictType: '',
            htmlType: index % 2 === 0 ? 'input' : 'select',
            createOperation: true,
            updateOperation: true,
            listOperation: true,
            listOperationCondition: '=',
            listOperationResult: true,
            createTime: time(10)
          }
        })
      })
    }
    if (path === '/infra/codegen/preview') {
      return ok([{ filePath: 'src/views/demo/index.vue', code: '<template>\n  <div>Hash Mock 生成代码示例</div>\n</template>\n' }])
    }

    if (/export-excel|get-import-template|export/.test(path)) {
      return {
        raw: 'ID,名称,状态\n1,演示数据一,正常\n2,演示数据二,停用\n',
        contentType: 'text/csv; charset=utf-8',
        contentDisposition: 'attachment; filename="hash-mock-export.csv"'
      }
    }
    if (/\/infra\/file\/upload/.test(path)) return ok('https://example.com/hash/mock/upload.png')
    if (/\/infra\/file\/download/.test(path)) {
      return { raw: 'hash mock file content', contentType: 'text/plain; charset=utf-8', contentDisposition: 'attachment; filename="hash-mock-file.txt"' }
    }

    if (method === 'GET') {
      if (/\/page$/.test(path)) {
        var totalCount = 24 + (seed % 47)
        var pageNo = Math.max(1, Number(query.get('pageNo') || 1) || 1)
        var pageSize = Math.max(1, Number(query.get('pageSize') || 10) || 10)
        var all = Array.from({ length: totalCount }, function (_, index) { return makeRecord(path, index, seed) })
        var filtered = all.filter(function (record) {
          for (var pair of query.entries()) {
            var key = pair[0]
            var value = pair[1]
            if (!value || ['pageNo', 'pageSize', 'ids', 'dictType', 'createTime'].indexOf(key) >= 0) continue
            if (!(key in record)) continue
            if (String(record[key]).toLowerCase().indexOf(value.toLowerCase()) < 0) return false
          }
          return true
        })
        return ok({ list: filtered.slice((pageNo - 1) * pageSize, pageNo * pageSize), total: filtered.length })
      }
      if (/\/list$|\/list-all$|\/tree$|\/simple-list$/.test(path)) {
        var ids = query.get('ids')
        if (ids) return ok(ids.split(',').filter(Boolean).map(function (value, index) { return makeRecord(path, Number(value) || index, seed) }))
        return ok(Array.from({ length: 8 + (seed % 12) }, function (_, index) { return makeRecord(path, index, seed) }))
      }
      var detailId = Number(query.get('id') || query.get('dictCode') || 1) || 1
      return ok(Object.assign(makeRecord(path, detailId % 20, seed), { id: detailId }))
    }

    if (method === 'POST') {
      if (/\/create$|\/add$|\/import$/.test(path)) return ok((body && body.id) || (Date.now() % 100000))
      return ok(true)
    }
    return ok(true)
  }

  function toPayload(result) {
    var contentType = result.contentType || 'application/json; charset=utf-8'
    var text = result.raw !== undefined ? result.raw : JSON.stringify(result.data)
    var headerText = 'content-type: ' + contentType + '\r\n'
    if (result.contentDisposition) headerText += 'content-disposition: ' + result.contentDisposition + '\r\n'
    return { text: text, contentType: contentType, headerText: headerText }
  }

  function define(target, name, value) {
    try {
      Object.defineProperty(target, name, { value: value, configurable: true, writable: false })
    } catch (error) {
      target[name] = value
    }
  }

  var nativeOpen = XMLHttpRequest.prototype.open
  var nativeSend = XMLHttpRequest.prototype.send
  XMLHttpRequest.prototype.open = function (method, url) {
    this.__hashMockMethod = String(method).toUpperCase()
    this.__hashMockUrl = String(url)
    return nativeOpen.apply(this, arguments)
  }
  XMLHttpRequest.prototype.send = function (body) {
    var url = this.__hashMockUrl || ''
    if (url.indexOf('admin-api') < 0) return nativeSend.apply(this, arguments)

    var parsedBody = body
    if (typeof body === 'string') {
      try { parsedBody = JSON.parse(body) } catch (error) { parsedBody = body }
    }
    var payload = toPayload(resolve(this.__hashMockMethod || 'GET', url, parsedBody))
    var response = payload.text
    if (this.responseType === 'blob') {
      response = new Blob([payload.text], { type: payload.contentType })
    } else if (this.responseType === 'arraybuffer') {
      response = new TextEncoder().encode(payload.text).buffer
    }

    define(this, 'status', 200)
    define(this, 'statusText', 'OK')
    define(this, 'readyState', 4)
    define(this, 'responseURL', new URL(url, location.href).href)
    define(this, 'responseText', payload.text)
    define(this, 'response', response)
    this.getAllResponseHeaders = function () { return payload.headerText }

    var self = this
    setTimeout(function () {
      if (typeof self.onloadend === 'function') self.onloadend()
      self.dispatchEvent(new Event('load'))
      self.dispatchEvent(new Event('loadend'))
    }, 0)
    return undefined
  }

  var nativeFetch = window.fetch ? window.fetch.bind(window) : null
  if (nativeFetch) {
    window.fetch = function (input, init) {
      var url = typeof input === 'string' ? input : (input && input.url) || ''
      if (!url || url.indexOf('admin-api') < 0) return nativeFetch(input, init)
      var method = (init && init.method) || (input && input.method) || 'GET'
      var body = init && init.body
      if (typeof body === 'string') {
        try { body = JSON.parse(body) } catch (error) {}
      }
      var payload = toPayload(resolve(String(method).toUpperCase(), url, body))
      return Promise.resolve(new Response(payload.text, {
        status: 200,
        statusText: 'OK',
        headers: { 'Content-Type': payload.contentType }
      }))
    }
  }
})()
