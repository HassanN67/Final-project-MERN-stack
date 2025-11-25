import React from 'react'
import { useParams } from 'react-router-dom'
import { useProducts } from '../../hooks/useProducts'
import LoadingSpinner from '../common/LoadingSpinner'

const ProductDetail = () => {
  const { id } = useParams()
  const { getProductById } = useProducts()
  const [product, setProduct] = React.useState(null)
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    const loadProduct = async () => {
      try {
        const productData = await getProductById(id)
        setProduct(productData)
      } catch (error) {
        console.error('Failed to load product:', error)
      } finally {
        setLoading(false)
      }
    }

    loadProduct()
  }, [id])

  if (loading) {
    return <LoadingSpinner />
  }

  if (!product) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Product not found
        </h2>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        {product.name}
      </h1>
      <p className="text-gray-600 dark:text-gray-400">
        {product.description}
      </p>
    </div>
  )
}

export default ProductDetail