import { useSelector } from 'react-redux'

/**
 * Redux Store 状态查看器
 * 实时展示 Redux Store 中的所有数据
 */
function ReduxStoreViewer() {
  // 获取整个 Redux store 的状态
  const entireStore = useSelector(state => state)
  
  // 格式化 JSON 显示
  const formatJSON = (data) => {
    return JSON.stringify(data, null, 2)
  }
  
  // 获取购物车状态
  const cart = entireStore.cart || {}
  
  return (
    <div style={{
      backgroundColor: '#f3e5f5',  // 浅紫色背景
      border: '4px solid #9c27b0',  // 紫色边框
      borderRadius: '8px',
      padding: '20px',
      margin: '20px',
      position: 'relative'
    }}>
      {/* 组件标签 */}
      <div style={{
        position: 'absolute',
        top: '-15px',
        left: '20px',
        backgroundColor: '#9c27b0',
        color: 'white',
        padding: '5px 15px',
        borderRadius: '4px',
        fontWeight: 'bold',
        fontSize: '14px'
      }}>
        📦 组件 4: Redux Store 状态查看器
      </div>
      
      <h3 style={{ marginTop: '10px', color: '#9c27b0' }}>🔍 实时 Redux Store 状态</h3>
      
      {/* 说明 */}
      <div style={{
        backgroundColor: '#e1bee7',
        color: '#4a148c',
        padding: '12px',
        borderRadius: '4px',
        fontSize: '13px',
        marginBottom: '20px',
        border: '1px solid #9c27b0'
      }}>
        💡 <strong>作用</strong>：实时显示 Redux Store 中的所有数据<br/>
        📌 <strong>代码</strong>：<code>useSelector(state =&gt; state)</code><br/>
        🔄 <strong>自动更新</strong>：任何组件修改 store，这里立即更新
      </div>
      
      {/* 快速统计 */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '15px',
        marginBottom: '20px'
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '15px',
          borderRadius: '8px',
          border: '2px solid #ff6b6b',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#ff6b6b' }}>
            {cart.totalQuantity || 0}
          </div>
          <div style={{ color: '#666', marginTop: '5px' }}>总商品数量</div>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          padding: '15px',
          borderRadius: '8px',
          border: '2px solid #4CAF50',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#4CAF50' }}>
            ¥{cart.totalAmount || 0}
          </div>
          <div style={{ color: '#666', marginTop: '5px' }}>总金额</div>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          padding: '15px',
          borderRadius: '8px',
          border: '2px solid #2196F3',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#2196F3' }}>
            {cart.items?.length || 0}
          </div>
          <div style={{ color: '#666', marginTop: '5px' }}>商品种类</div>
        </div>
      </div>
      
      {/* 购物车商品列表 */}
      {cart.items && cart.items.length > 0 && (
        <div style={{
          backgroundColor: 'white',
          padding: '15px',
          borderRadius: '8px',
          marginBottom: '20px',
          border: '2px solid #9c27b0'
        }}>
          <h4 style={{ margin: '0 0 15px 0', color: '#9c27b0' }}>📦 购物车商品列表</h4>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f3e5f5' }}>
                <th style={{ padding: '10px', textAlign: 'left', borderBottom: '2px solid #9c27b0' }}>ID</th>
                <th style={{ padding: '10px', textAlign: 'left', borderBottom: '2px solid #9c27b0' }}>商品名称</th>
                <th style={{ padding: '10px', textAlign: 'right', borderBottom: '2px solid #9c27b0' }}>单价</th>
                <th style={{ padding: '10px', textAlign: 'center', borderBottom: '2px solid #9c27b0' }}>数量</th>
                <th style={{ padding: '10px', textAlign: 'right', borderBottom: '2px solid #9c27b0' }}>小计</th>
              </tr>
            </thead>
            <tbody>
              {cart.items.map(item => (
                <tr key={item.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '10px' }}>{item.id}</td>
                  <td style={{ padding: '10px', fontWeight: 'bold' }}>{item.name}</td>
                  <td style={{ padding: '10px', textAlign: 'right', color: '#666' }}>¥{item.price}</td>
                  <td style={{ padding: '10px', textAlign: 'center', fontWeight: 'bold', color: '#2196F3' }}>
                    {item.quantity}
                  </td>
                  <td style={{ padding: '10px', textAlign: 'right', fontWeight: 'bold', color: '#4CAF50' }}>
                    ¥{item.totalPrice}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      
      {/* 完整的 Store 状态 (JSON 格式) */}
      <div style={{
        backgroundColor: '#263238',
        color: '#aed581',
        padding: '20px',
        borderRadius: '8px',
        fontFamily: 'Consolas, Monaco, "Courier New", monospace',
        fontSize: '13px',
        overflow: 'auto',
        maxHeight: '400px'
      }}>
        <div style={{
          color: '#fff',
          marginBottom: '10px',
          fontWeight: 'bold',
          fontSize: '14px'
        }}>
          📄 完整 Redux Store 状态 (JSON 格式)
        </div>
        <pre style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
          {formatJSON(entireStore)}
        </pre>
      </div>
      
      {/* 数据说明 */}
      <div style={{
        marginTop: '15px',
        padding: '15px',
        backgroundColor: '#fff3cd',
        borderRadius: '4px',
        fontSize: '13px',
        border: '1px solid #ffc107'
      }}>
        <strong>💡 数据说明：</strong>
        <ul style={{ margin: '10px 0', paddingLeft: '20px' }}>
          <li><code>items</code>: 购物车中的商品列表数组</li>
          <li><code>totalQuantity</code>: 购物车商品总数量</li>
          <li><code>totalAmount</code>: 购物车商品总金额</li>
          <li>每个商品包含: <code>id, name, price, quantity, totalPrice</code></li>
        </ul>
      </div>
    </div>
  )
}

export default ReduxStoreViewer

