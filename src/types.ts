export interface ILenguagesType {
    en: string
    hy: string
    ru: string
}

export interface ICategoriesType {
    createdAt: string
    description: ILenguagesType
    headerHero: string
    icon: string
    id: string
    isActive: boolean
    name: ILenguagesType
    order: number
    slug: string
    updatedAt: string
    __v: number
    _id: string
}

export interface ISliceType {
    categories: ICategoriesType[] | []
    loading: boolean
    error: null 
}

export interface IValuesType { 
    name: string; 
    email: string; 
    company?: string; 
    message?: string 
}