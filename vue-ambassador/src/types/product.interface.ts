export interface IProduct {
  id: number
  title: string
  description: string
  image_url: string
  price: number
}

export interface IProductLink {
  id: number
}

export interface IProductWithPagination {
  data: IProduct[]
  pagination: IPagination
}

interface IPagination {
  total: number
  perPage: number
  currentPage: number
  lastPage: number
}

export interface IProductFilters {
  search: string
  sort: string
  page: number
}