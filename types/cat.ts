/**
 * Types for Cataas API
 * https://cataas.com/
 */

export interface Cat {
  _id?: string
  id?: string
  mimetype?: string
  size?: number
  tags?: string[]
  createdAt?: string
  updatedAt?: string
}

export interface CatsResponse {
  cats: Cat[]
  total: number
}
