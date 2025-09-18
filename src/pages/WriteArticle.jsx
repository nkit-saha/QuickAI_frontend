import { Edit, Sparkles } from 'lucide-react'
import React, { useState } from 'react'

const WriteArticle = () => {
  const articleLength = [
    {length:800, text: 'Short (500-800 words)'},
    {length:1200, text: 'Medium (800-1200 words)'},
    {length:1600, text: 'Long (1200+ words)'}
  ]
  const [selectedLength, setSelectedLength] = useState(articleLength[0])
  const [input, setInput] = useState('')
  const onSubmitHandler = async(e) => {
    e.preventDefault();
  }
  return (
    <div className='h-full overflow-y-scroll p-6 flex items-start flex-wrap gap-4 text-slate-700'>
      {/* left col */}
      <form onSubmit={onSubmitHandler} className='w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200'>
          <div className='flex items-center gap-3'>
            <Sparkles className='w-6 text-[#4A7AEF]'/>
            <h1 className='text-xl font-semibold'>Article Configuration</h1>
          </div>
          <p className='mt-6 text-sm font-medium'>Article Topic</p>
          <input onChange={()=> setInput(e.target.value)} value={input} type="text" className='w-full p-2 px-3 mt-2 outline-none text-sm rounded-md border border-gray-300' placeholder='The future of artificial intelligence is...' required/>
          <p className='mt-4 text-sm font-medium'>Article Length</p>
          <div className='mt-3 flex gap-3 flex-wrap sm:max-w-9/11'>
            {articleLength.map((item, index)=>
            <span onClick={()=> setSelectedLength(item)} className={`text-xs px-4 py-1 border rounded-full cursor-pointer ${selectedLength.text === item.text ? 'bg-blue-50 text-blue-700' : 'text-gray-500 border-gray-300'}`} key={index}>{item.text}</span> )}
          </div>
          <br />
          <button className='w-full flex justify-center items-center gap-2 bg-gradient-to-r from-[#226BFF] to-[#65ADFF] text-white px-4 py-2 mt-6 text-sm rounded-lg cursor-pointer'>
            <Edit className='w-5'/>
            Generate article
          </button>
      </form>
      {/* right col */}
      <div className='w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-96 max-h-[600px]'>
              <div className='flex items-center gap-3'>
                <Edit className='w-5 h-5 text-[#4A7AEF]'/>
                <h1 className='text-xl font-semibold'>Generated article</h1>
              </div>
              <div className='flex-1 flex justify-center items-center'>
                <div className='text-sm flex flex-col items-center gap-5 text-gray-400'>
                <Edit className='w-9 h-9'/>
                <p>Enter a topic and click "Generate article" to get started</p>
                </div>
              </div>
      </div>
    </div>
  )
}

export default WriteArticle



// import { Edit, Sparkles } from 'lucide-react'
// import React, { useState } from 'react'
// import { useAuth } from '@clerk/clerk-react' // ✅ Import here

// const WriteArticle = () => {
//   const articleLength = [
//     {length:800, text: 'Short (500-800 words)'},
//     {length:1200, text: 'Medium (800-1200 words)'},
//     {length:1600, text: 'Long (1200+ words)'}
//   ]
//   const [selectedLength, setSelectedLength] = useState(articleLength[0])
//   const [input, setInput] = useState('')
//   const [result, setResult] = useState(null) // ✅ For displaying result
//   const { getToken } = useAuth(); // ✅ Get token from Clerk

//   const onSubmitHandler = async(e) => {
//     e.preventDefault();
//     try {
//         const token = await getToken(); // ✅ Retrieve token

//         const response = await fetch('http://localhost:3000/api/ai/generate-article', {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Authorization': `Bearer ${token}` // ✅ Send token in header
//             },
//             body: JSON.stringify({
//                 prompt: input,
//                 length: selectedLength.length
//             })
//         });

//         const data = await response.json();
//         setResult(data); // ✅ Save result in state
//     } catch (error) {
//         console.error('Error generating article:', error);
//     }
//   }

//   return (
//     <div className='h-full overflow-y-scroll p-6 flex items-start flex-wrap gap-4 text-slate-700'>
//       {/* left col */}
//       <form onSubmit={onSubmitHandler} className='w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200'>
//           <div className='flex items-center gap-3'>
//             <Sparkles className='w-6 text-[#4A7AEF]'/>
//             <h1 className='text-xl font-semibold'>Article Configuration</h1>
//           </div>
//           <p className='mt-6 text-sm font-medium'>Article Topic</p>
//           <input onChange={(e)=> setInput(e.target.value)} value={input} type="text" className='w-full p-2 px-3 mt-2 outline-none text-sm rounded-md border border-gray-300' placeholder='The future of artificial intelligence is...' required/>
//           <p className='mt-4 text-sm font-medium'>Article Length</p>
//           <div className='mt-3 flex gap-3 flex-wrap sm:max-w-9/11'>
//             {articleLength.map((item, index)=>
//             <span onClick={()=> setSelectedLength(item)} className={`text-xs px-4 py-1 border rounded-full cursor-pointer ${selectedLength.text === item.text ? 'bg-blue-50 text-blue-700' : 'text-gray-500 border-gray-300'}`} key={index}>{item.text}</span> )}
//           </div>
//           <br />
//           <button type="submit" className='w-full flex justify-center items-center gap-2 bg-gradient-to-r from-[#226BFF] to-[#65ADFF] text-white px-4 py-2 mt-6 text-sm rounded-lg cursor-pointer'>
//             <Edit className='w-5'/>
//             Generate article
//           </button>

//           {result && (
//             <div className="mt-4 p-4 bg-gray-50 rounded-md text-sm text-gray-700">
//               {result.success ? result.content : result.message}
//             </div>
//           )}
//       </form>
//       {/* right col */}
//       <div className='w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-96 max-h-[600px]'>
//               <div className='flex items-center gap-3'>
//                 <Edit className='w-5 h-5 text-[#4A7AEF]'/>
//                 <h1 className='text-xl font-semibold'>Generated article</h1>
//               </div>
//               <div className='flex-1 flex justify-center items-center'>
//                 <div className='text-sm flex flex-col items-center gap-5 text-gray-400'>
//                 <Edit className='w-9 h-9'/>
//                 <p>Enter a topic and click "Generate article" to get started</p>
//                 </div>
//               </div>
//       </div>
//     </div>
//   )
// }

// export default WriteArticle
