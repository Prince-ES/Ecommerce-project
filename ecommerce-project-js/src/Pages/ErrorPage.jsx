import {Header} from '../components/Header'
import './ErrorPage.css';

export function Errorpage({cart}){
  return (
    <>
    <title>Error 404</title>
    <Header cart={cart}/>
      <div class="error-message">
        <h1>Error 404</h1>
        <h2>Page Not Found</h2>
      </div>
    </>
  )
}