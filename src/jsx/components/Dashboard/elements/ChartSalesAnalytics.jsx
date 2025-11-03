import { Fragment } from "react"
import ReactApexChart from "react-apexcharts";

const ChartSalesAnalytics = () =>{
    const series = [
        {
            name: 'Earning',
            data: [45, 49, 50, 62, 65, 52, 80, 60, 40, 38, 73, 75]
        },
        {
            name: 'Outgoing',
            data: [25, 24, 12, 20, 21, 32, 33, 38, 20, 25, 24, 20]
        }
    ];

    const options = {
        chart: {
           height: 280,
            type: 'area',
            toolbar:{
                show: false
            },
        },
        colors:[
            "var(--bs-primary)",
            "var(--bs-info)"
        ],
        dataLabels: {
            enabled: false
        },
        stroke: {
            curve: 'smooth',
            width: 2,
            lineCap: 'square',
        },
        legend:{
            show: false,
        },
        grid:{
            show: true,
            strokeSolidArray: 3,
            borderColor: 'var(--bs-border-color)',
        },
        yaxis: {
            min: 0,
            max: 100,
            tickAmount: 4,
            labels: {
                style: {
                    colors: 'var(--bs-gray-300)',
                    fontSize: '13px',
                },
                formatter: function (value) {
                    return value;
                }
            },
        },
        xaxis: {
            categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
            enabled: true,
            labels:{
                style: {
                    colors: 'var(--bs-gray-300)',
                    fontSize: '13px',
                },
            },
            axisTicks : {
                show : false
            },
            axisBorder : {
                show : false
            },
        },
        fill:{
            type:'gradient',
            gradient: {
                colorStops:[ 
                    [
                        {
                            offset: 0,
                            color: 'var(--bs-primary)',
                            opacity: 0.2
                        },
                        {
                            offset: 50,
                            color: 'var(--bs-primary)',
                            opacity: 0.1
                        },
                        {
                            offset: 80,
                            color: 'var(--bs-primary)',
                            opacity: 0
                        }
                    ],
                    [
                        {
                            offset: 0,
                            color: 'var(--bs-info)',
                            opacity: 0.2
                        },
                        {
                            offset: 0.4,
                            color: 'var(--bs-info)',
                            opacity: 0.2
                        },
                        {
                            offset: 100,
                            color: 'var(--bs-info)',
                            opacity: 0.2
                        }
                    ],
                ]
            },				
        },
        tooltip: {
            x: {
                format: 'dd/MM/yy HH:mm'
            },
        },
        responsive: [{
            breakpoint: 575,
            options: {
                chart : {
                    height: 200,
                },
                stroke :{
                    width : 3,
                },
                yaxis: {
                    labels:{
                        style: {
                            fontSize: '11px',
                        },
                    },
                },
                xaxis: {
                    labels:{
                        style: {
                            fontSize: '11px',
                        },
                    },
                },
            },
        }]
    }
    return(
        <Fragment>
            <ReactApexChart
                options={options}
                series={series}
                type="area"
                height={280}
            />
        </Fragment>
    )
}
export default ChartSalesAnalytics;