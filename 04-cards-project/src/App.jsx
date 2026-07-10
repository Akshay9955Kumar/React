import React from 'react'
import Card from './components/card'
import User from './components/User'
import { Contact } from 'lucide-react'



const App = () => {
  
const jobOpenings = [
  {
    "brandLogo": "data:image/png;base64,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",
    "companyName": "Google",
    "datePosted": "5 days ago",
    "jobTitle": "Senior Software Engineer - Cloud Infrastructure",
    "tag1": "Full-time",
    "tag2": "Senior Level",
    "payPerHour": 85,
    "location": "Bengaluru, India"
  },
  {
    "brandLogo": "https://www.microsoft.com/favicon.ico",
    "companyName": "Microsoft",
    "datePosted": "2 weeks ago",
    "jobTitle": "Cloud Architect - Azure Solutions",
    "tag1": "Full-time",
    "tag2": "Senior Level",
    "payPerHour": 72,
    "location": "Hyderabad, India"
  },
  {
    "brandLogo": "https://www.amazon.com/favicon.ico",
    "companyName": "Amazon",
    "datePosted": "1 week ago",
    "jobTitle": "Software Development Engineer II",
    "tag1": "Full-time",
    "tag2": "Mid-Level",
    "payPerHour": 48,
    "location": "Bangalore, India"
  },
  {
    "brandLogo": "data:image/png;base64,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",
    "companyName": "Meta (Facebook)",
    "datePosted": "3 days ago",
    "jobTitle": "AI/ML Engineer - Computer Vision",
    "tag1": "Full-time",
    "tag2": "Mid-Level",
    "payPerHour": 62,
    "location": "Bengaluru, India"
  },
  {
    "brandLogo": "https://www.apple.com/favicon.ico",
    "companyName": "Apple",
    "datePosted": "10 days ago",
    "jobTitle": "Firmware Engineer - Silicon",
    "tag1": "Full-time",
    "tag2": "Senior Level",
    "payPerHour": 68,
    "location": "Bangalore, India"
  },
  {
    "brandLogo": "https://www.netflix.com/favicon.ico",
    "companyName": "Netflix",
    "datePosted": "4 weeks ago",
    "jobTitle": "Backend Engineer - Streaming Platform",
    "tag1": "Part-time",
    "tag2": "Junior Level",
    "payPerHour": 38,
    "location": "Mumbai, India"
  },
  {
    "brandLogo": "https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png",
    "companyName": "Google",
    "datePosted": "8 days ago",
    "jobTitle": "Data Engineer - Analytics",
    "tag1": "Full-time",
    "tag2": "Mid-Level",
    "payPerHour": 55,
    "location": "Hyderabad, India"
  },
  {
    "brandLogo": "https://www.nvidia.com/favicon.ico",
    "companyName": "NVIDIA",
    "datePosted": "2 weeks ago",
    "jobTitle": "CUDA Kernel Developer",
    "tag1": "Full-time",
    "tag2": "Senior Level",
    "payPerHour": 78,
    "location": "Bengaluru, India"
  },
  {
    "brandLogo": "https://www.microsoft.com/favicon.ico",
    "companyName": "Microsoft",
    "datePosted": "1 week ago",
    "jobTitle": "Product Manager - Developer Tools",
    "tag1": "Full-time",
    "tag2": "Mid-Level",
    "payPerHour": 52,
    "location": "Delhi, India"
  },
  {
    "brandLogo": "https://www.amazon.com/favicon.ico",
    "companyName": "Amazon",
    "datePosted": "3 days ago",
    "jobTitle": "Junior Software Engineer - AWS",
    "tag1": "Full-time",
    "tag2": "Junior Level",
    "payPerHour": 32,
    "location": "Mumbai, India"
  }
];

console.log(jobOpenings);


  return (
    <div className='parent'>
      {jobOpenings.map(function(elem , idx){
        
        return     <Card key={idx} company={elem.companyName} jobTitle={elem.jobTitle}  datePosted={elem.datePosted}  location={elem.location} payPerHour={elem.payPerHour} brandLogo={elem.brandLogo}
         tag1={elem.tag1} tag2={elem.tag2} />
      


      })}

      

      


      </div>

  )
}

export default App

