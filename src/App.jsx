import { Suspense } from "react"
import Navbar from "./component/NavBar/Navbar"
import Pricing from "./component/NavBar/Pricing/Pricing"


const pricingPromise = fetch('pricing.json').then(res => res.json())
function App() {


  return (
    <>
      <header>
        <Navbar></Navbar>
      </header>
      <main>
        <Suspense  fallback={<p className="text-center mt-3 text-primary"><span className="loading loading-bars loading-xl"></span></p>}>
          <Pricing pricingPromise={pricingPromise}></Pricing>
        </Suspense>
      </main>
    </>
  )
}

export default App
