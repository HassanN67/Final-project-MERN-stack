import React from 'react'
import { useParams } from 'react-router-dom'
import ProductDetail from '../components/products/ProductDetail'

const ProductDetailPage = () => {
  const { id } = useParams()

  return <ProductDetail productId={id} />
}

export default ProductDetailPage