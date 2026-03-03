import { NavLink } from 'react-router-dom'
import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { categoriesThunk } from '../../store/slices/categoriesSlice/categoriesThunk'


const Services = () => {
    const dispatch = useAppDispatch()
    const { categories } = useAppSelector(state => state.categories)
    const { lang } = useAppSelector(state => state.languages)

    useEffect(() => {
        dispatch(categoriesThunk())
    }, [])

    return (
        <div className='py-10 px-4'>
            <h3 className='text-center text-xl pb-10 capitalize'>Մեր հիմնական ծառայությունների ցանկը</h3>
            <div className='grid grid-cols-2 gap-2 text-sm'>
                {
                    categories?.map(c => {
                        return (
                            <NavLink to={c.slug} key={c._id}>
                                <img src={`https://service-api.lovess.net/${c.icon}`} className='object-cover rounded-xl w-full min-h-40 aspect-square' />
                                <p className='text-center pt-1 h-15 flex justify-center items-center'> {c.name?.[lang] || c.name?.hy}</p>
                            </NavLink>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default Services