import { Provider } from 'react-redux';
import CommentsContainer from './components/CommentsContainer';
import PhoneContainer from './components/PhoneContainer';
import TvContainer from './components/tvContainer';
import store from './redux/store';

function App() {
  return (
    <Provider store={store}>
      <div className="section-one">
        <PhoneContainer />
        <TvContainer />
      </div>
      <CommentsContainer />
    </Provider>
  );
}

export default App;
