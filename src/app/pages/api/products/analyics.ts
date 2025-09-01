
import type { NextApiRequest, NextApiResponse } from 'next'

type Product = {
  id: string
  name: string
  price: number
  description: string
  category: string
  stock: number
  image?: string
  valueCurrency?: string
  productType?: string
  categoryCode?: string
  status?: string
  brandCode?: string
  partNumber?: string
  lineCode?: string
  plannerCode?: string
}

type AnalyticsData = {
  totalProducts: number
  totalValue: number
  averagePrice: number
  totalStock: number
  highestValueProduct: Product | null
  lowestValueProduct: Product | null
  currencyStats: Array<{ currency: string; count: number; averageValue: number }>
  productTypeStats: Array<{ type: string; totalValue: number; maxValue: number; minValue: number }>
  categoryCodeStats: Array<{ code: string; averageValue: number }>
  statusStats: Array<{ status: string; count: number }>
  brandCodeStats: Array<{ brand: string; totalValue: number }>
  uniquePartNumbers: number
  lineCodeStats: Array<{ lineCode: string; averageValue: number; count: number }>
  plannerCodeMaxValues: Array<{ plannerCode: string; maxValue: number }>
  categoryStats: Array<{ category: string; count: number; totalValue: number }>
  priceRanges: Array<{ range: string; count: number }>
  stockAnalysis: Array<{ productName: string; stock: number; price: number }>
}

type ApiResponse = {
  success: boolean
  message: string
  analytics?: AnalyticsData
}

// Enhanced product data to simulate the SQL queries
let products: Product[] = [
  {
    id: '1',
    name: 'Laptop HP',
    price: 800,
    description: 'Laptop profesional',
    category: 'Electrónicos',
    stock: 10,
    valueCurrency: 'USD',
    productType: 'Computadora',
    categoryCode: 'ELEC001',
    status: 'Disponible',
    brandCode: 'HP',
    partNumber: 'HP-LAP-001',
    lineCode: 'LINE-A',
    plannerCode: 'PLAN-001'
  },
  {
    id: '2',
    name: 'Mouse Logitech',
    price: 25,
    description: 'Mouse inalámbrico',
    category: 'Accesorios',
    stock: 50,
    valueCurrency: 'USD',
    productType: 'Accesorio',
    categoryCode: 'ACC001',
    status: 'Disponible',
    brandCode: 'LOGITECH',
    partNumber: 'LOG-MOU-001',
    lineCode: 'LINE-B',
    plannerCode: 'PLAN-001'
  },
  {
    id: '3',
    name: 'Teclado Mecánico',
    price: 120,
    description: 'Teclado gaming',
    category: 'Accesorios',
    stock: 30,
    valueCurrency: 'EUR',
    productType: 'Accesorio',
    categoryCode: 'ACC002',
    status: 'Agotado',
    brandCode: 'RAZER',
    partNumber: 'RAZ-KEY-001',
    lineCode: 'LINE-A',
    plannerCode: 'PLAN-002'
  },
  {
    id: '4',
    name: 'Monitor Samsung',
    price: 300,
    description: 'Monitor 24 pulgadas',
    category: 'Electrónicos',
    stock: 15,
    valueCurrency: 'USD',
    productType: 'Monitor',
    categoryCode: 'ELEC002',
    status: 'Disponible',
    brandCode: 'SAMSUNG',
    partNumber: 'SAM-MON-001',
    lineCode: 'LINE-C',
    plannerCode: 'PLAN-002'
  },
  {
    id: '5',
    name: 'Auriculares Sony',
    price: 150,
    description: 'Auriculares noise-cancelling',
    category: 'Audio',
    stock: 20,
    valueCurrency: 'EUR',
    productType: 'Audio',
    categoryCode: 'AUD001',
    status: 'Disponible',
    brandCode: 'SONY',
    partNumber: 'SON-AUR-001',
    lineCode: 'LINE-B',
    plannerCode: 'PLAN-003'
  },
  {
    id: '6',
    name: 'Tablet Apple',
    price: 500,
    description: 'iPad Air',
    category: 'Electrónicos',
    stock: 8,
    valueCurrency: 'USD',
    productType: 'Tablet',
    categoryCode: 'ELEC003',
    status: 'Disponible',
    brandCode: 'APPLE',
    partNumber: 'APP-TAB-001',
    lineCode: 'LINE-A',
    plannerCode: 'PLAN-003'
  }
]

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse>
) {
  if (req.method !== 'GET') {
    return res.status(405).json({
      success: false,
      message: 'Método no permitido. Solo se acepta GET.'
    })
  }

  try {
    // 1. Contar productos en la tabla
    const totalProducts = products.length

    // 2. Calcular el valor total de todos los productos
    const totalValue = products.reduce((sum, product) => sum + product.price, 0)

    // 3. Obtener el valor promedio de los productos
    const averagePrice = totalProducts > 0 ? totalValue / totalProducts : 0

    // 4. Encontrar el producto con el valor más alto
    const highestValueProduct = products.reduce((max, product) => 
      product.price > (max?.price || 0) ? product : max, null as Product | null)

    // 5. Encontrar el producto con el valor más bajo
    const lowestValueProduct = products.reduce((min, product) => 
      product.price < (min?.price || Infinity) ? product : min, null as Product | null)

    // 6. Contar el número de productos de cada tipo de moneda
    // 7. Calcular el valor promedio por cada tipo de moneda
    const currencyGroups = products.reduce((acc, product) => {
      const currency = product.valueCurrency || 'N/A'
      if (!acc[currency]) {
        acc[currency] = { products: [], totalValue: 0 }
      }
      acc[currency].products.push(product)
      acc[currency].totalValue += product.price
      return acc
    }, {} as Record<string, { products: Product[]; totalValue: number }>)

    const currencyStats = Object.entries(currencyGroups).map(([currency, data]) => ({
      currency,
      count: data.products.length,
      averageValue: data.totalValue / data.products.length
    }))

    // 8. Obtener el valor total por productType
    // 9. Encontrar el valor máximo y mínimo por productType
    const productTypeGroups = products.reduce((acc, product) => {
      const type = product.productType || 'N/A'
      if (!acc[type]) {
        acc[type] = []
      }
      acc[type].push(product)
      return acc
    }, {} as Record<string, Product[]>)

    const productTypeStats = Object.entries(productTypeGroups).map(([type, typeProducts]) => ({
      type,
      totalValue: typeProducts.reduce((sum, p) => sum + p.price, 0),
      maxValue: Math.max(...typeProducts.map(p => p.price)),
      minValue: Math.min(...typeProducts.map(p => p.price))
    }))

    // 10. Calcular el valor promedio por cada categoryCode
    const categoryCodeGroups = products.reduce((acc, product) => {
      const code = product.categoryCode || 'N/A'
      if (!acc[code]) {
        acc[code] = []
      }
      acc[code].push(product)
      return acc
    }, {} as Record<string, Product[]>)

    const categoryCodeStats = Object.entries(categoryCodeGroups).map(([code, codeProducts]) => ({
      code,
      averageValue: codeProducts.reduce((sum, p) => sum + p.price, 0) / codeProducts.length
    }))

    // 11. Contar productos disponibles en cada status
    const statusGroups = products.reduce((acc, product) => {
      const status = product.status || 'N/A'
      acc[status] = (acc[status] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const statusStats = Object.entries(statusGroups).map(([status, count]) => ({
      status,
      count
    }))

    // 12. Calcular el valor total por cada brandCode
    const brandCodeGroups = products.reduce((acc, product) => {
      const brand = product.brandCode || 'N/A'
      if (!acc[brand]) {
        acc[brand] = 0
      }
      acc[brand] += product.price
      return acc
    }, {} as Record<string, number>)

    const brandCodeStats = Object.entries(brandCodeGroups).map(([brand, totalValue]) => ({
      brand,
      totalValue
    }))

    // 13. Obtener el número total de códigos únicos (partNumber)
    const uniquePartNumbers = new Set(products.map(p => p.partNumber)).size

    // 14. Calcular valor promedio y cantidad por cada lineCode
    const lineCodeGroups = products.reduce((acc, product) => {
      const lineCode = product.lineCode || 'N/A'
      if (!acc[lineCode]) {
        acc[lineCode] = []
      }
      acc[lineCode].push(product)
      return acc
    }, {} as Record<string, Product[]>)

    const lineCodeStats = Object.entries(lineCodeGroups).map(([lineCode, lineProducts]) => ({
      lineCode,
      averageValue: lineProducts.reduce((sum, p) => sum + p.price, 0) / lineProducts.length,
      count: lineProducts.length
    }))

    // 15. Encontrar el producto con valor más alto por cada plannerCode
    const plannerCodeGroups = products.reduce((acc, product) => {
      const plannerCode = product.plannerCode || 'N/A'
      if (!acc[plannerCode]) {
        acc[plannerCode] = []
      }
      acc[plannerCode].push(product)
      return acc
    }, {} as Record<string, Product[]>)

    const plannerCodeMaxValues = Object.entries(plannerCodeGroups).map(([plannerCode, plannerProducts]) => ({
      plannerCode,
      maxValue: Math.max(...plannerProducts.map(p => p.price))
    }))

    // Estadísticas originales
    const totalStock = products.reduce((sum, product) => sum + product.stock, 0)

    const categoryStats = Object.entries(
      products.reduce((acc, product) => {
        if (!acc[product.category]) {
          acc[product.category] = { count: 0, totalValue: 0 }
        }
        acc[product.category].count++
        acc[product.category].totalValue += product.price
        return acc
      }, {} as Record<string, { count: number; totalValue: number }>)
    ).map(([category, stats]) => ({
      category,
      count: stats.count,
      totalValue: stats.totalValue
    }))

    const priceRanges = [
      {
        range: 'Bajo (< $100)',
        count: products.filter(p => p.price < 100).length
      },
      {
        range: 'Medio ($100 - $200)',
        count: products.filter(p => p.price >= 100 && p.price <= 200).length
      },
      {
        range: 'Alto (> $200)',
        count: products.filter(p => p.price > 200).length
      }
    ]

    const stockAnalysis = products.map(product => ({
      productName: product.name,
      stock: product.stock,
      price: product.price
    }))

    const analytics: AnalyticsData = {
      totalProducts,
      totalValue,
      averagePrice,
      totalStock,
      highestValueProduct,
      lowestValueProduct,
      currencyStats,
      productTypeStats,
      categoryCodeStats,
      statusStats,
      brandCodeStats,
      uniquePartNumbers,
      lineCodeStats,
      plannerCodeMaxValues,
      categoryStats,
      priceRanges,
      stockAnalysis
    }

    res.status(200).json({
      success: true,
      message: 'Análisis completo obtenido exitosamente.',
      analytics
    })

  } catch (error) {
    console.error('Error al obtener análisis:', error)
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor.'
    })
  }
}
