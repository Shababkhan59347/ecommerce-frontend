import React, { useEffect, useState } from 'react'
import { getMaincategory } from '../Redux/ActionCreators/MaincategoryActionCreators'
import { getSubcategory } from '../Redux/ActionCreators/SubcategoryActionCreators '
import { getBrand } from '../Redux/ActionCreators/BrandActionCreators '
import { getProduct } from '../Redux/ActionCreators/ProductActionCreators '
import SingleProduct from '../Component/SingleProduct'
import { useDispatch, useSelector } from 'react-redux'
import { data } from 'react-router-dom'


let colors = ['white', 'black', 'blue', 'red', 'green', 'yellow']
let sizes = [28, 30, 32, 34, 36, 40, "normal"]

export default function ShopPage() {

  let [filter, setFilter] = useState({
    maincategory: [],
    subcategory: [],
    brand: [],
    color: [],
    size: []
  })
  let [data, setData] = useState([])
  let [shortFilter, setShortFilter] = useState("1")
let[search,setSearch]=useState()
  let MaincategoryStateData = useSelector(state => state.MaincategoryStateData)
  let SubcategoryStateData = useSelector(state => state.SubcategoryStateData)
  let BrandStateData = useSelector(state => state.BrandStateData)
  let ProductStateData = useSelector(state => state.ProductStateData)
  let dispatch = useDispatch()


  function getInputCheckbox(key, value) {
    let arr = filter[key]

    if (arr.includes(value))
      arr = arr.filter(x => x !== value)
    else
      arr.push(value)
    setFilter({ ...filter, [key]: arr })
    applyFilter({ ...filter, [key]: arr })

  }
  function applyFilter(filter) {
    let data = ProductStateData.filter(x => x.status &&
      (filter.maincategory.length === 0 || filter.maincategory.includes(x.maincategory)) &&
      (filter.subcategory.length === 0 || filter.subcategory.includes(x.subcategory)) &&
      (filter.brand.length === 0 || filter.brand.includes(x.brand)) &&
      (filter.color.length === 0 || (new Set(filter.color).intersection(new Set(x.color))).size > 0) &&
      (filter.size.length === 0 || (new Set(filter.size).intersection(new Set(x.size))).size > 0)
    )
    applySortFilter(shortFilter, data)
  }

   // search
  function postData(e){
    e.preventDefault()
    let ch=search.toLocaleLowerCase()
    let data=ProductStateData.filter(x=>x.status &&
       (x.name.toLocaleLowerCase().includes(ch))||
      (x.maincategory.toLocaleLowerCase()===ch)||
      (x.subcategory.toLocaleLowerCase()===ch)||
      (x.brand.toLocaleLowerCase()===ch)||
      (x.color.includes(ch))

    )
    applySortFilter(shortFilter,data)
  }

  function applySortFilter(shortFilter, data) {
    setShortFilter(shortFilter)
    if (shortFilter === "1")
      data = data.sort((x, y) => y.id.localeCompare(x.id))

    else if (shortFilter === "2")
      data = data.sort((x, y) => x.finalPrice - y.finalPrice)
    else
      data = data.sort((x, y) => y.finalPrice - x.finalPrice)
    setData(data)
  }
 


  useEffect(() => {
    (() => dispatch(getMaincategory()))()
  }, [MaincategoryStateData])

  useEffect(() => {
    (() => dispatch(getSubcategory()))()
  }, [SubcategoryStateData])

  useEffect(() => {
    (() => dispatch(getBrand()))()
  }, [BrandStateData])

  useEffect(() => {
    (() => {
      dispatch(getProduct())
      if (ProductStateData.length)
        applyFilter(filter)
    })()
  }, [ProductStateData.length])
  return (
    <>
      <div className='container my-3'>
        <div className='row'>
          <div className='col-lg-2'>
            <h3 className='bg-primary p-2 text-center rounded'> Maincategory</h3>
            {MaincategoryStateData.filter(x => x.status).map(item => {
              return <div key={item.id}>
                <input type='checkbox' onChange={() => getInputCheckbox("maincategory", item.name)}
                  checked={filter.maincategory.includes(item.name)} item={item.name} />
                <label className='m-2'>{item.name}</label>
              </div>
            })}

            <h3 className='bg-primary p-2 text-center rounded'> Subcategory</h3>
            {SubcategoryStateData.filter(x => x.status).map(item => {
              return <div key={item.id}>
                <input type='checkbox' onChange={() => getInputCheckbox("subcategory", item.name)}
                  checked={filter.subcategory.includes(item.name)} item={item.name} />
                <label className='m-2'>{item.name}</label>
              </div>
            })}
            <h3 className='bg-primary p-2 text-center rounded'> Brand</h3>
            {BrandStateData.filter(x => x.status).map(item => {
              return <div key={item.id}>
                <input type='checkbox' onChange={() => getInputCheckbox("brand", item.name)}
                  checked={filter.brand.includes(item.name)} item={item.name} />
                <label className='m-2'>{item.name}</label>
              </div>
            })}

            <h3 className='bg-primary p-2 text-center rounded'> Colors</h3>
            {colors.map((item, index) => {
              return <div key={index}>
                <input type='checkbox' onChange={() => getInputCheckbox("color", item)}
                  checked={filter.color.includes(item)} item={item} />
                <label className='m-2'>{item}</label>
              </div>
            })}

            <h3 className='bg-primary p-2 text-center rounded'> Sizes</h3>
            {sizes.map((item, index) => {
              return <div key={index}>
                <input type='checkbox' onChange={() => getInputCheckbox("size", item)}
                  checked={filter.size.includes(item)} item={item} />
                <label className='m-2'>{item}</label>
              </div>
            })}
          </div>
          <div className='col-lg-10'>
            <div className='row'>
              <div className='col-lg-8'>
                <form onSubmit={postData}>
                  <div className='btn-group w-100'>
                    <input type="search " name="search" onChange={(e) => setSearch(e.target.value)}
                     placeholder='search product by name,category,color and size' className='form-control'></input>
                     <button className='btn btn-primary'>search</button>
                  </div>
                </form>
              </div>
              <div className='col-lg-4'>
                <select name="sortFilter" onChange={(e) => applySortFilter(e.target.value, data)} className='form-control border-primary' >
                  <option value="1">latest</option>
                  <option value="2">Price:low to high</option>
                  <option value="3">Price:high to low</option>
                </select>
              </div>
              
            </div>

            <div className='row mt-3'>
              {data.map((item) => {
                return <div className='col-lg-4 col-md-6 col-12 mb-3' key={item.id}>
                  <SingleProduct item={item} />
                </div>
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}


