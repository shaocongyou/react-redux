import { useSelector, useDispatch } from 'react-redux'
import { addItem, removeItem, clearCart } from './store/modules/cartStore'
import ReduxStoreViewer from './ReduxStoreViewer'

/**
 * Redux 购物车演示
 * 展示多个组件如何通过 Redux 共享状态
 */

// ============================================
// 组件 1: 顶部导航栏 - 显示购物车数量
// ============================================
function Header() {
  // 从 Redux store 获取购物车数量
  const totalQuantity = useSelector(state => state.cart.totalQuantity)
  
  return (
    <div style={{
      backgroundColor: '#ffe6e6',  // 浅红色背景
      border: '4px solid #ff6b6b',  // 红色边框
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
        backgroundColor: '#ff6b6b',
        color: 'white',
        padding: '5px 15px',
        borderRadius: '4px',
        fontWeight: 'bold',
        fontSize: '14px'
      }}>
        📦 组件 1: Header
      </div>
      
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '10px'
      }}>
        <h2 style={{ margin: 0, color: '#333' }}>🛒 Redux 购物车演示</h2>
        <div style={{
          backgroundColor: '#ff6b6b',
          padding: '10px 20px',
          borderRadius: '20px',
          fontSize: '18px',
          fontWeight: 'bold',
          color: 'white'
        }}>
          购物车: {totalQuantity} 件商品
        </div>
      </div>
      
      {/* 说明 */}
      <div style={{
        marginTop: '15px',
        backgroundColor: '#fff3cd',
        color: '#856404',
        padding: '12px',
        borderRadius: '4px',
        fontSize: '13px',
        border: '1px solid #ffc107'
      }}>
        💡 <strong>作用</strong>：从 Redux Store 读取购物车数量并显示<br/>
        📌 <strong>代码</strong>：<code>useSelector(state =&gt; state.cart.totalQuantity)</code>
      </div>
    </div>
  )
}

// ============================================
// 组件 2: 商品列表 - 添加商品到购物车
// ============================================
function ProductList() {
  const dispatch = useDispatch()
  
  // 模拟商品数据
  const products = [
    { id: 1, name: '苹果 iPhone 15', price: 5999 },
    { id: 2, name: '华为 Mate 60', price: 6999 },
    { id: 3, name: '小米 14', price: 3999 },
    { id: 4, name: 'MacBook Pro', price: 12999 },
    { id: 5, name: 'iPad Air', price: 4599 },
    { id: 6, name: 'AirPods Pro', price: 1999 }
  ]
  
  // 添加商品到购物车
  const handleAddToCart = (product) => {
    dispatch(addItem(product))
    console.log('📦 添加商品:', product.name)
  }
  
  return (
    <div style={{
      backgroundColor: '#e6f3ff',  // 浅蓝色背景
      border: '4px solid #2196F3',  // 蓝色边框
      borderRadius: '8px',
      padding: '20px',
      position: 'relative',
      minHeight: '400px'
    }}>
      {/* 组件标签 */}
      <div style={{
        position: 'absolute',
        top: '-15px',
        left: '20px',
        backgroundColor: '#2196F3',
        color: 'white',
        padding: '5px 15px',
        borderRadius: '4px',
        fontWeight: 'bold',
        fontSize: '14px'
      }}>
        📦 组件 2: ProductList
      </div>
      
      <h3 style={{ marginTop: '10px' }}>📱 商品列表</h3>
      
      {/* 说明 */}
      <div style={{
        backgroundColor: '#d1ecf1',
        color: '#0c5460',
        padding: '12px',
        borderRadius: '4px',
        fontSize: '13px',
        marginBottom: '15px',
        border: '1px solid #17a2b8'
      }}>
        💡 <strong>作用</strong>：点击按钮调用 <code>dispatch(addItem())</code> 修改 Redux Store<br/>
        📌 <strong>效果</strong>：Header 和 Cart 组件会自动更新
      </div>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '15px'
      }}>
        {products.map(product => (
          <div key={product.id} style={{
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <h4 style={{ margin: '0 0 10px 0' }}>{product.name}</h4>
              <p style={{
                color: '#e74c3c',
                fontSize: '20px',
                fontWeight: 'bold',
                margin: '10px 0'
              }}>
                ¥{product.price}
              </p>
            </div>
            <button
              onClick={() => handleAddToCart(product)}
              style={{
                padding: '10px',
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 'bold'
              }}
            >
              ➕ 加入购物车
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

// ============================================
// 组件 3: 购物车 - 显示和管理购物车商品
// ============================================
function Cart() {
  const dispatch = useDispatch()
  
  // 从 Redux store 获取购物车数据
  const cartItems = useSelector(state => state.cart.items)
  const totalAmount = useSelector(state => state.cart.totalAmount)
  const totalQuantity = useSelector(state => state.cart.totalQuantity)
  
  // 增加商品数量
  const handleAdd = (item) => {
    dispatch(addItem(item))
  }
  
  // 减少商品数量
  const handleRemove = (id) => {
    dispatch(removeItem(id))
  }
  
  // 清空购物车
  const handleClear = () => {
    dispatch(clearCart())
  }
  
  return (
    <div style={{
      backgroundColor: '#e6ffe6',  // 浅绿色背景
      border: '4px solid #4CAF50',  // 绿色边框
      borderRadius: '8px',
      padding: '20px',
      position: 'relative',
      minHeight: '300px'
    }}>
      {/* 组件标签 */}
      <div style={{
        position: 'absolute',
        top: '-15px',
        left: '20px',
        backgroundColor: '#4CAF50',
        color: 'white',
        padding: '5px 15px',
        borderRadius: '4px',
        fontWeight: 'bold',
        fontSize: '14px'
      }}>
        📦 组件 3: Cart
      </div>
      
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '15px',
        marginTop: '10px'
      }}>
        <h3 style={{ margin: 0 }}>🛍️ 购物车</h3>
        {cartItems.length > 0 && (
          <button
            onClick={handleClear}
            style={{
              padding: '8px 16px',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            清空购物车
          </button>
        )}
      </div>
      
      {/* 说明 */}
      <div style={{
        backgroundColor: '#d4edda',
        color: '#155724',
        padding: '12px',
        borderRadius: '4px',
        fontSize: '13px',
        marginBottom: '15px',
        border: '1px solid #28a745'
      }}>
        💡 <strong>作用</strong>：从 Redux Store 读取购物车商品列表<br/>
        📌 <strong>代码</strong>：<code>useSelector(state =&gt; state.cart.items)</code><br/>
        🔄 <strong>自动更新</strong>：当 ProductList 添加商品时，这里会自动更新
      </div>
      
      {cartItems.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '40px',
          color: '#999'
        }}>
          <p style={{ fontSize: '48px', margin: '0' }}>🛒</p>
          <p>购物车是空的，快去添加商品吧！</p>
        </div>
      ) : (
        <div>
          {cartItems.map(item => (
            <div key={item.id} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '15px',
              marginBottom: '10px',
              backgroundColor: '#f8f9fa',
              borderRadius: '8px',
              border: '1px solid #dee2e6'
            }}>
              <div style={{ flex: 1 }}>
                <h4 style={{ margin: '0 0 5px 0' }}>{item.name}</h4>
                <p style={{ margin: '0', color: '#666' }}>
                  单价: ¥{item.price} × {item.quantity} = ¥{item.totalPrice}
                </p>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button
                  onClick={() => handleRemove(item.id)}
                  style={{
                    padding: '5px 15px',
                    backgroundColor: '#6c757d',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  -
                </button>
                
                <span style={{
                  minWidth: '30px',
                  textAlign: 'center',
                  fontSize: '18px',
                  fontWeight: 'bold'
                }}>
                  {item.quantity}
                </span>
                
                <button
                  onClick={() => handleAdd(item)}
                  style={{
                    padding: '5px 15px',
                    backgroundColor: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  +
                </button>
              </div>
            </div>
          ))}
          
          {/* 总计 */}
          <div style={{
            marginTop: '20px',
            padding: '20px',
            backgroundColor: '#fff3cd',
            borderRadius: '8px',
            border: '2px solid #ffc107'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '18px',
              marginBottom: '10px'
            }}>
              <span>商品数量：</span>
              <strong>{totalQuantity} 件</strong>
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '24px',
              color: '#e74c3c',
              fontWeight: 'bold'
            }}>
              <span>总金额：</span>
              <span>¥{totalAmount}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ============================================
// 主组件：组合所有子组件
// ============================================
function ReduxCartExample() {
  return (
    <div style={{ backgroundColor: '#f5f5f5', minHeight: '100vh', paddingBottom: '40px' }}>
      {/* 总体说明 */}
      <div style={{
        padding: '20px',
        backgroundColor: '#fff9c4',
        border: '3px solid #fbc02d',
        margin: '20px',
        borderRadius: '8px'
      }}>
        <h2 style={{ margin: '0 0 15px 0', color: '#f57f17' }}>🎯 Redux 多组件通信演示</h2>
        <div style={{ fontSize: '15px', lineHeight: '1.8' }}>
          <p style={{ margin: '5px 0' }}>
            ✅ <strong style={{ color: '#ff6b6b' }}>组件 1 (Header - 红色)</strong>：显示购物车总数量
          </p>
          <p style={{ margin: '5px 0' }}>
            ✅ <strong style={{ color: '#2196F3' }}>组件 2 (ProductList - 蓝色)</strong>：添加商品到购物车
          </p>
          <p style={{ margin: '5px 0' }}>
            ✅ <strong style={{ color: '#4CAF50' }}>组件 3 (Cart - 绿色)</strong>：显示购物车商品列表
          </p>
          <p style={{ margin: '5px 0' }}>
            ✅ <strong style={{ color: '#9c27b0' }}>组件 4 (ReduxStoreViewer - 紫色)</strong>：实时显示 Redux Store 状态
          </p>
          <p style={{ margin: '10px 0 5px 0', color: '#d32f2f', fontWeight: 'bold' }}>
            🔄 四个组件通过 Redux Store 共享同一份数据，一个组件修改，其他组件自动更新！
          </p>
        </div>
      </div>
      
      {/* 组件 1: 顶部导航 */}
      <Header />
      
      {/* 两列布局：商品列表 + 购物车 */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.5fr 1fr',
        gap: '20px',
        padding: '0 20px'
      }}>
        {/* 组件 2：商品列表 */}
        <ProductList />
        
        {/* 组件 3：购物车 */}
        <Cart />
      </div>
      
      {/* 组件 4: Redux Store 状态查看器 */}
      <ReduxStoreViewer />
      
      {/* 数据流说明 */}
      <div style={{
        margin: '20px',
        padding: '20px',
        backgroundColor: 'white',
        borderRadius: '8px',
        border: '2px solid #9c27b0'
      }}>
        <h3 style={{ color: '#9c27b0' }}>📊 Redux 数据流向图</h3>
        <div style={{ 
          fontFamily: 'monospace', 
          lineHeight: '2',
          fontSize: '15px',
          backgroundColor: '#f3e5f5',
          padding: '20px',
          borderRadius: '8px'
        }}>
          <div>1️⃣ 用户点击 <strong style={{ color: '#2196F3' }}>ProductList</strong> 的"加入购物车"按钮</div>
          <div style={{ paddingLeft: '40px', color: '#999' }}>↓</div>
          <div>2️⃣ <strong style={{ color: '#2196F3' }}>ProductList</strong>: <code>dispatch(addItem(product))</code></div>
          <div style={{ paddingLeft: '40px', color: '#999' }}>↓</div>
          <div>3️⃣ <strong style={{ color: '#9c27b0' }}>Redux Store</strong>: 执行 reducer，更新 state</div>
          <div style={{ paddingLeft: '40px', color: '#999' }}>↓</div>
          <div>4️⃣ <strong style={{ color: '#ff6b6b' }}>Header</strong> 和 <strong style={{ color: '#4CAF50' }}>Cart</strong>: <code>useSelector</code> 检测到变化</div>
          <div style={{ paddingLeft: '40px', color: '#999' }}>↓</div>
          <div>5️⃣ <strong style={{ color: '#ff6b6b' }}>Header</strong> 和 <strong style={{ color: '#4CAF50' }}>Cart</strong>: 自动重新渲染，显示最新数据 ✅</div>
        </div>
        
        <div style={{
          marginTop: '20px',
          padding: '15px',
          backgroundColor: '#fff3cd',
          borderRadius: '4px',
          border: '2px solid #ffc107'
        }}>
          <strong style={{ fontSize: '16px' }}>💡 关键点：</strong>
          <ul style={{ margin: '10px 0', lineHeight: '1.8' }}>
            <li>三个组件之间<strong>没有直接联系</strong>（没有 props 传递）</li>
            <li>都通过 <strong>Redux Store</strong> 这个"中间人"来通信</li>
            <li>任何组件修改数据，其他组件<strong>自动感知变化</strong></li>
            <li>这就是 Redux 解决的核心问题：<strong>跨组件状态共享</strong></li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default ReduxCartExample

