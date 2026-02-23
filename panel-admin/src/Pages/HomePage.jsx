// import React from 'react'
// import BoxTotal from '../components/Home page/BoxTotal'
// import BarChartHome from '../components/Home page/BarChartHome'
// import HomePieChart from '../components/Home page/HomePieChart'
// import LastTicckets from '../components/Home page/LastTickets'

// export default function HomePage() {
//   return (
//     <div className='overflow-hidden'>
// <div className='bg-blue-400 w-20 h-1 absolute left-0 top-40'></div>
// <BoxTotal/>
// {/* <div classN{/* <div className='bg-blue-400 w-138 h-1 absolute right-0 top-40'></div> */}
// ame='rounded-lg w-100  h-300 mt-10'>
//   <BarChartHome/>


// </div> 
// <div className='rounded-lg w-200  absolute mt-10 left-10'>
//   <BarChartHome/>

// </div>
//  <div className="w-100  absolute top-65 right-60">
//       <HomePieChart />
//     </div>
 
//     <div className='w-200  mt-120 ml-10 bg-blue-500 rounded-lg'>
//         <LastTicckets/>

//     </div>
//     </div>
//   )
// }
import React from 'react'
import BoxTotal from '../components/Home page/BoxTotal'
import BarChartHome from '../components/Home page/BarChartHome'
import HomePieChart from '../components/Home page/HomePieChart'
import LastTicckets from '../components/Home page/LastTickets'
import TotalButton from '../components/Home page/TotalButton'

export default function HomePage() {
  return (
    <div className='overflow-hidden'>
{/* <div className='bg-blue-400 w-138 h-1 absolute right-0 top-40'></div> */}
<div className='bg-blue-400 w-20 h-1 absolute left-0 top-40'></div>
<BoxTotal/>
{/* <div className='rounded-lg w-100  h-300 mt-10'>
  <BarChartHome/>


</div> */}
<div className='rounded-lg w-200  absolute mt-10 left-10'>
  <BarChartHome/>

</div>
 <div className="w-100  absolute top-65 right-60">
      <HomePieChart />
    </div>
 <div className='bg-blue-400 w-100 h-1 absolute ml-50 top-180'></div>
    <div className='w-200  mt-130 ml-10  '>
        <LastTicckets/>

    
    </div>
    <div className=' w-100 h-89 rounded-lg bg-white ml-220 absolute top-265  shadow-xl  shadow-blue-500/40'>
      <TotalButton/>
    </div>
    </div>
  )
}