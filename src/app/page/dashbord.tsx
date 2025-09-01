import { useState, useEffect } from 'react'
import type { NextPage } from 'next'
import Head from 'next/head'
// import Navigation from '../components/Navigation'
// TODO: Update the import path below if Navigation is located elsewhere
// import Navigation from '../../components/Navigation'
import { Bar, Pie, Line } from 'react-chartjs-2'
import styles from 

'../../styles/Dashboard.module.css'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement } from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement)

export function dashbord() {
  const [barData] = useState({
    labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
    datasets: [
      {
        label: 'Sales',
        data: [65, 59, 80, 81, 56, 55, 40],
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
      },
    ],
  })
    const [pieData, setPieData] = useState({
    labels: ['Red', 'Blue', 'Yellow'],
    datasets: [
        { data: [300, 50, 100],
          backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
          hoverBackgroundColor: ['#FF6384', '#36A2EB', '#FFCE56']
        }
    ]
  })    
    const [lineData, setLineData] = useState({
    labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
    datasets: [
      {
        label: 'Revenue',
        data: [65, 59, 80, 81, 56, 55, 40],
        fill: false,
        borderColor: 'rgba(75,192,192,1)',
        tension: 0.1
      }
    ]
  })
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        // Simulate data fetching
        const fetchData = async () => {
            try {
                // Simulate a delay
                await new Promise((resolve) => setTimeout(resolve, 1000))
                // Here you would fetch and set your data
                setLoading(false)
            }   
            catch (err) {
                setError('Failed to load data')
                setLoading(false)
            }
        }
        fetchData()
    }, [])

    if (loading) return <p>Loading...</p>
    if (error) return <p>{error}</p>
    return (
        <div className={styles.container}>
            <Head>      
                <title>Dashboard</title>
                <meta name="description" content="Dashboard page with charts" />
                <link rel="icon" href="/favicon.ico" />
            </Head>
            {/* <Navigation /> */}
            <main className={styles.main}>
                <h1 className={styles.title}>Dashboard</h1>
                <div className={styles.charts}>
                    <div className={styles.chart}>  
                        <h2>Bar Chart</h2>
                        <Bar data={barData} />
                    </div>
                    <div className={styles.chart}>  
                        <h2>Pie Chart</h2>
                        <Pie data={pieData} />
                    </div>
                    <div className={styles.chart}>  
                        <h2>Line Chart</h2>
                        <Line data={lineData} />
                    </div>
                </div>
            </main>
        </div>
    )
}