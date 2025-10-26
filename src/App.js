import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, addToNum } from './store/modules/counterStore'

function App() {
  // 使用 useSelector 获取 store 中的数据
  const { count } = useSelector(state => state.counter)
  
  // 使用 useDispatch 获取 dispatch 方法
  const dispatch = useDispatch()

  return (
    <div>
      <h1>React Redux Counter</h1>
      <div>
        <button onClick={() => dispatch(decrement())}>-</button>
        <span style={{ margin: '0 20px', fontSize: '24px' }}>{count}</span>
        <button onClick={() => dispatch(increment())}>+</button>
      </div>
      <div style={{ marginTop: '20px' }}>
        <button onClick={() => dispatch(addToNum(10))}>设置为 10</button>
        <button onClick={() => dispatch(addToNum(20))}>设置为 20</button>
      </div>
    </div>
  );
}

export default App;
