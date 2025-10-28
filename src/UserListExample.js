import { useState, useEffect } from 'react'

/**
 * 用户列表示例 - 不使用 Redux
 * 演示：useState + fetch 处理异步操作
 */
function UserListExample() {
  // 状态管理
  const [users, setUsers] = useState([])           // 用户列表
  const [loading, setLoading] = useState(false)    // 加载状态
  const [error, setError] = useState(null)         // 错误信息
  const [searchTerm, setSearchTerm] = useState('') // 搜索关键词

  // 异步函数：获取用户列表
  const fetchUsers = async () => {
    console.log('🌐 开始获取用户数据...')
    setLoading(true)
    setError(null)

    try {
      // 模拟网络请求（使用真实 API）
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      
      if (!response.ok) {
        throw new Error('网络请求失败')
      }

      const data = await response.json()
      console.log('✅ 获取成功，共', data.length, '个用户')
      
      setUsers(data)  // 更新用户列表
    } catch (err) {
      console.error('❌ 获取失败:', err.message)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // 清空用户列表（本地操作，同步）
  const clearUsers = () => {
    setUsers([])
    console.log('🗑️ 清空用户列表')
  }

  // 删除用户（本地操作，同步）
  const deleteUser = (id) => {
    setUsers(users.filter(user => user.id !== id))
    console.log('🗑️ 删除用户 ID:', id)
  }

  // 过滤用户（本地操作，同步）
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // 组件挂载时自动获取数据（可选）
  useEffect(() => {
    // 取消注释下面这行，组件加载时会自动获取数据
    // fetchUsers()
  }, [])

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>👥 用户列表管理</h1>
      <p style={{ color: '#666' }}>
        📌 这个案例<strong>不使用 Redux</strong>，只用 useState + fetch
      </p>

      {/* 操作按钮 */}
      <div style={{ marginBottom: '20px' }}>
        <button
          onClick={fetchUsers}
          disabled={loading}
          style={{
            padding: '10px 20px',
            marginRight: '10px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? '⏳ 加载中...' : '🔄 获取用户列表 (异步)'}
        </button>

        <button
          onClick={clearUsers}
          disabled={users.length === 0}
          style={{
            padding: '10px 20px',
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: users.length === 0 ? 'not-allowed' : 'pointer'
          }}
        >
          🗑️ 清空列表 (同步)
        </button>
      </div>

      {/* 搜索框 */}
      {users.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <input
            type="text"
            placeholder="🔍 搜索用户名..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              padding: '10px',
              width: '100%',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '16px'
            }}
          />
        </div>
      )}

      {/* 状态显示 */}
      <div style={{ marginBottom: '20px' }}>
        {loading && (
          <div style={{ padding: '20px', backgroundColor: '#f0f8ff', borderRadius: '4px' }}>
            ⏳ 正在加载数据...
          </div>
        )}

        {error && (
          <div style={{ padding: '20px', backgroundColor: '#ffe0e0', borderRadius: '4px', color: '#d00' }}>
            ❌ 错误：{error}
          </div>
        )}

        {!loading && !error && users.length === 0 && (
          <div style={{ padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
            👆 点击"获取用户列表"按钮开始
          </div>
        )}
      </div>

      {/* 用户列表 */}
      {filteredUsers.length > 0 && (
        <div>
          <h2>
            共 {filteredUsers.length} 个用户
            {searchTerm && ` (搜索: "${searchTerm}")`}
          </h2>
          <div style={{ display: 'grid', gap: '10px' }}>
            {filteredUsers.map((user) => (
              <div
                key={user.id}
                style={{
                  padding: '15px',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  backgroundColor: 'white',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <h3 style={{ margin: '0 0 5px 0' }}>
                    👤 {user.name}
                  </h3>
                  <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>
                    📧 {user.email}
                  </p>
                  <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>
                    📞 {user.phone}
                  </p>
                </div>
                <button
                  onClick={() => deleteUser(user.id)}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  🗑️ 删除
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 统计信息 */}
      {users.length > 0 && (
        <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
          <h3>📊 统计信息</h3>
          <ul style={{ margin: '10px 0' }}>
            <li>总用户数: {users.length}</li>
            <li>显示用户数: {filteredUsers.length}</li>
            <li>加载状态: {loading ? '加载中' : '空闲'}</li>
            <li>搜索关键词: {searchTerm || '无'}</li>
          </ul>
        </div>
      )}

      {/* 说明 */}
      <div style={{ marginTop: '30px', padding: '15px', backgroundColor: '#fff3cd', borderRadius: '4px' }}>
        <h3>💡 技术说明</h3>
        <ul>
          <li>✅ <strong>不使用 Redux</strong>，只用 <code>useState</code> 管理状态</li>
          <li>🌐 <strong>异步操作：</strong>使用 <code>fetch</code> + <code>async/await</code> 获取用户列表</li>
          <li>⏳ 包含加载状态（loading）和错误处理（error）</li>
          <li>🔍 <strong>同步操作：</strong>本地搜索过滤、删除用户、清空列表</li>
          <li>📊 实时统计信息显示</li>
          <li>🎯 对比异步操作（网络请求）和同步操作（本地操作）的区别</li>
        </ul>
      </div>
    </div>
  )
}

export default UserListExample

