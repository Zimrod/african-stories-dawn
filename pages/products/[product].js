import { products } from '../../data/products'
import ProductSection from '@/components/ProductSection'

function ProductPage({ productData }) {  
  return (
    <div className="min-h-screen py-12 sm:pt-20">
      <ProductSection productData={productData} />
    </div>
  )
}

export async function getStaticPaths() {
  // Get all product handles from the flattened structure
  const paths = products.map((product) => ({
    params: { product: product.handle }
  }))

  return {
    paths,
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  // Find the product by handle in the flattened array
  const productData = products.find(p => p.handle === params.product)

  if (!productData) {
    return {
      notFound: true
    }
  }

  return {
    props: {
      productData,
    },
  }
}

export default ProductPage
