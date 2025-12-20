import React , {useEffect, useState} from 'react'


const Search=()=>{
    const [searchValue,setSearchValue]=useState("")
    const [searchResult,setSearchResult]=useState([])
    const [tempSearchResult,SetTempSearchResult]=useState([])

    const getMovie=async()=>{
        const result=await fetch('https://fakestoreapi.com/products')
        
        .then(res=>res.json())            
            .then(json=>{
                setSearchResult(json)
                SetTempSearchResult(json)
                console.log(json[0]);
                
            })
    }

    useEffect(()=>{
        getMovie()
    },[])
    

    const handleChange=(event)=>{
          console.log(event);
        setSearchValue(event.target.value)

        const result=tempSearchResult.filter(data=>data.title.toLowerCase().includes(event.target.value.toLowerCase()))
        setSearchResult(result)
    }
    

    

    return(
        <div className='bg'>
            <div className='phone'>
                <div className='top'>
                    <div className='top1'></div>
                    <input className='search' type="text" placeholder='search...' onChange={handleChange}/>
                </div>
                <div className='list'>
                    {searchResult.map((value,index)=>(
                         <div className='lines' key={value.id}>
                    <img src={value.image} alt={value.title} width="100" />
                     <p>{value.title}</p>
 n                       </div>
                    ))}
                </div>
            </div>
            <div className='right'>
               <div className='text'><h1>Filtering a List With a Text Input</h1>
               </div> 
            </div>
        </div>
    )
}

export default Search