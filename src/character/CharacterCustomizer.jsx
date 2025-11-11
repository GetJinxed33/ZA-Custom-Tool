import React, { useState, useEffect } from 'react'
import catalogData from '../../data/catalog.json'

export default function CharacterCustomizer(){
  const initialCatalog = catalogData
  const [catalog] = useState(initialCatalog)
  const [selection, setSelection] = useState({
    skinTone: catalog.body.skinTones[0],
    hair: null,
    outfit: null,
    accessories: [],
  })

  function toggleAccessory(accId){
    setSelection(s=>{
      const has = s.accessories.includes(accId)
      return {...s, accessories: has? s.accessories.filter(a=>a!==accId) : [...s.accessories, accId]}
    })
  }
  function pick(category, id){
    setSelection(s=>({...s, [category]: id}))
  }
  function exportBuild(){
    const build = { createdAt: new Date().toISOString(), selection }
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(build,null,2))
    const dl = document.createElement('a')
    dl.setAttribute('href', dataStr)
    dl.setAttribute('download', 'za-character.json')
    dl.click()
  }
  function clearSelection(){
    setSelection({ skinTone: catalog.body.skinTones[0], hair:null, outfit:null, accessories:[]})
  }

  const selectedHair = catalog.hairstyles.find(h=>h.id===selection.hair)
  const selectedOutfit = catalog.outfits.find(o=>o.id===selection.outfit)

  return (
    <div className='grid grid-cols-12 gap-6'>
      <aside className='col-span-4 bg-white p-4 rounded-lg shadow'>
        <h2 className='text-lg font-semibold mb-3'>Catalog</h2>

        <section className='mb-4'>
          <h3 className='font-medium'>Skin tone</h3>
          <div className='flex gap-2 mt-2'>
            {catalog.body.skinTones.map(c=>(
              <button key={c} onClick={()=>setSelection(s=>({...s, skinTone:c}))}
                className={'w-8 h-8 rounded-full border-2 '+(selection.skinTone===c? 'ring-2':'')}
                style={{background:c}} aria-label={'skin '+c} />
            ))}
          </div>
        </section>

        <section className='mb-4'>
          <h3 className='font-medium'>Hairstyles</h3>
          <div className='grid grid-cols-3 gap-2 mt-2'>
            {catalog.hairstyles.map(h=>(
              <button key={h.id} onClick={()=>pick('hair',h.id)} className={'p-1 border rounded '+(selection.hair===h.id? 'ring-2':'')}>
                <img src={h.img} alt={h.name} className='w-full h-16 object-contain' />
                <div className='text-xs'>{h.name}</div>
              </button>
            ))}
          </div>
        </section>

        <section className='mb-4'>
          <h3 className='font-medium'>Outfits</h3>
          <div className='grid grid-cols-2 gap-2 mt-2'>
            {catalog.outfits.map(o=>(
              <button key={o.id} onClick={()=>pick('outfit',o.id)} className={'p-1 border rounded '+(selection.outfit===o.id? 'ring-2':'')}>
                <img src={o.img} alt={o.name} className='w-full h-20 object-contain' />
                <div className='text-xs'>{o.name}</div>
              </button>
            ))}
          </div>
        </section>

        <section className='mb-4'>
          <h3 className='font-medium'>Accessories</h3>
          <div className='flex gap-2 flex-wrap mt-2'>
            {catalog.accessories.map(a=>(
              <button key={a.id} onClick={()=>toggleAccessory(a.id)} className={'p-1 border rounded '+(selection.accessories.includes(a.id)? 'ring-2':'')}>
                <img src={a.img} alt={a.name} className='w-16 h-16 object-contain' />
                <div className='text-xs'>{a.name}</div>
              </button>
            ))}
          </div>
        </section>

        <div className='mt-4 flex gap-2'>
          <button onClick={exportBuild} className='px-3 py-2 bg-blue-600 text-white rounded'>Export JSON</button>
          <button onClick={clearSelection} className='px-3 py-2 border rounded'>Reset</button>
        </div>
      </aside>

      <main className='col-span-8 bg-white p-6 rounded-lg shadow'>
        <h2 className='text-xl font-semibold mb-4'>Preview</h2>
        <div className='flex gap-6'>
          <div className='flex-1 flex items-center justify-center'>
            <div className='relative w-72 h-96 bg-white rounded-2xl shadow p-4 flex items-center justify-center'>
              <img src={catalog.body.baseSprite} alt='base' className='w-56 h-auto' />
              <div aria-hidden style={{position:'absolute', width:'14rem', height:'20rem', background:selection.skinTone, mixBlendMode:'multiply', opacity:0.6, borderRadius:8}} />
              {selectedOutfit && <img src={selectedOutfit.img} alt='outfit' className='absolute w-60 h-auto pointer-events-none' />}
              {selectedHair && <img src={selectedHair.img} alt='hair' className='absolute w-56 h-auto pointer-events-none' />}
              {selection.accessories.map(accId=>{
                const acc = catalog.accessories.find(a=>a.id===accId)
                if(!acc) return null
                return <img key={accId} src={acc.img} alt={acc.name} className='absolute w-40 h-auto pointer-events-none' />
              })}
            </div>
          </div>

          <div className='w-80'>
            <h3 className='font-medium'>Current selection</h3>
            <pre className='text-xs bg-gray-100 p-2 rounded mt-2 max-h-40 overflow-auto'>{JSON.stringify(selection,null,2)}</pre>
            <div className='mt-4'>
              <button onClick={()=>navigator.clipboard && navigator.clipboard.writeText(JSON.stringify(selection))} className='w-full px-3 py-2 border rounded'>Copy selection</button>
            </div>
          </div>
        </div>

        <p className='text-sm text-gray-600 mt-4'>Next step: replace sample `/data/catalog.json` with a full catalog extracted from public wikis. Ask me and I will fetch & normalize it for you.</p>
      </main>
    </div>
  )
}
