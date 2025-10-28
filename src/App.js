import { useState } from 'react'
import UserListExample from './UserListExample'
import ReduxCartExample from './ReduxCartExample'

function App() {
  // 切换显示的页面
  const [page, setPage] = useState('cart')  // 'cart' | 'userlist'

  return (
    <div>
      {/* 导航栏 */}
      <nav style={{ 
        padding: '20px', 
        backgroundColor: '#282c34', 
        marginBottom: '20px',
        display: 'flex',
        gap: '10px',
        flexWrap: 'wrap'
      }}>
        <button
          onClick={() => setPage('cart')}
          style={{
            padding: '10px 20px',
            backgroundColor: page === 'cart' ? '#61dafb' : '#444',
            color: page === 'cart' ? '#000' : '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: page === 'cart' ? 'bold' : 'normal',
            fontSize: '16px'
          }}
        >
          🛒 Redux 购物车演示（多组件通信）
        </button>
        <button
          onClick={() => setPage('userlist')}
          style={{
            padding: '10px 20px',
            backgroundColor: page === 'userlist' ? '#61dafb' : '#444',
            color: page === 'userlist' ? '#000' : '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: page === 'userlist' ? 'bold' : 'normal',
            fontSize: '16px'
          }}
        >
          📋 不用 Redux 的异步示例
        </button>
      </nav>

      {/* 根据选择显示不同的页面 */}
      {page === 'cart' ? (
        <ReduxCartExample />
      ) : (
        <UserListExample />
      )}
    </div>
  );
}

export default App;
