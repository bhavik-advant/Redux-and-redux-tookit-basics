
// fetching store and updating values in "functional" components

import { useSelector , useDispatch } from 'react-redux';
import classes from './Counter.module.css';
import { counterActions } from '../store/counter';

const Counter = () => {
    const dispatch = useDispatch()
    const counter = useSelector(state => state.counter.counter);
    const show = useSelector(state => state.counter.showCounter)
    
    //using "redux toolkit"
    const incrementHandler = () => {
      dispatch(counterActions.increment())
    }
    const increaseHandler = () => {
      dispatch(counterActions.increase(10)) // { type : IDENTIFIER , payload: 10}
    }
    const decrementHandler = () => {
      dispatch(counterActions.decrement())
    }
    const toggleCounterHandler = () => {
      dispatch(counterActions.toggleCounter())
    };

    //using "redux"
    // const incrementHandler = () => {
    //   dispatch({type : 'increment'})
    // }
    // const increaseHandler = () => {
    //   dispatch({type : 'increase' , amount : 5})
    // }
    // const decrementHandler = () => {
    //   dispatch({type : 'decrement'})
    // }
    // const toggleCounterHandler = () => {
    //   dispatch({type: 'toggle'})
    // };
    
        return (
            <main className={classes.counter}>
              <h1>Redux Counter</h1>
              {show && <div className={classes.value}>{counter}</div>}
              <div>
                <button onClick={incrementHandler}>Increment</button>
                <button onClick={increaseHandler}>Increment by 5</button>
                <button onClick={decrementHandler}>Decrement</button>
              </div>
              <button onClick={toggleCounterHandler}>Toggle Counter</button>
    </main>
  );
};
export default Counter;




// fetching redux store and updating values in "class" components

// import { connect } from 'react-redux';
// import classes from './Counter.module.css';
// import { Component } from 'react';

// class Counter extends Component{

//   incrementHandler(){
//     this.props.increment()
    
//   }
//   decrementHandler(){
//     this.props.decrement()

//   }
//   toggleCounterHandler(){

//   }
//   render() {
//     return (
//       <main className={classes.counter}>
//         <h1>Redux Counter</h1>
//         <div className={classes.value}>{this.props.counter}</div>
//         <div>
//           <button onClick={this.incrementHandler.bind(this)}>Increment</button>
//           <button onClick={this.decrementHandler.bind(this)}>Decrement</button>
//         </div>
//         <button onClick={this.toggleCounterHandler}>Toggle Counter</button>
//       </main>
//     );
//   }
// }

// // this is same as "useSelector" in the functional components
// const mapStatesToProps = state =>{
//   return {
//     counter : state.counter
//   }
// }

// // this is same as "useDispatch" in the functional components
// const mapDispatchToProps = dispatch => {
//   return {
//     increment : () => dispatch({type: 'increment'}),
//     decrement : () => dispatch({type: 'decrement'})
//   }
// }

// export default connect(mapStatesToProps,mapDispatchToProps)(Counter);
