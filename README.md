# **Swaas Prahari – AI-Enabled Air Quality Monitoring & Prediction System**

Swaas Prahari is an end-to-end IoT + Cloud + AI system designed to monitor, analyze, and predict real-time air quality across distributed sensor locations. It integrates hardware sensors, AWS serverless architecture, a React-based dashboard, and ML forecasting to deliver precise environmental insights for users, authorities, and smart-city applications.



## 🚀 **Project Overview**

The system continuously collects environmental readings (PM2.5, CO₂, Temperature, Humidity, AQI, etc.) from multiple IoT sensor nodes deployed across an area. Data is sent to AWS IoT Core → DynamoDB → aggregated using AWS Lambda → visualized on an interactive UI → and used for AI-based air quality prediction.



## 📡 **System Architecture**

### **1. IoT Layer**
- Distributed sensor nodes (DHT22, MQ135, PMS5003, etc.)
- Microcontroller (ESP32/ESP8266)
- Publishes readings to AWS IoT Core via MQTT
- Device configuration handled via IoT Thing Registry

### **2. Cloud Backend (AWS)**

| Component | Purpose |
|----------|---------|
| **IoT Core** | Receives sensor MQTT messages |
| **Lambda Functions** | Data processing + aggregation |
| **DynamoDB (Raw Table)** | Stores per-second / per-minute readings |
| **DynamoDB (Aggregated Table)** | Stores daily/hourly aggregated AQI |
| **API Gateway** | REST API for dashboard |
| **CloudWatch** | Scheduling and monitoring |

### **3. Frontend Dashboard**
- Built using **React + Vite + Axios**
- Real-time sensor readings
- Historical charts
- Area-based aggregated views
- Interactive map showing sensor locations
- AI-based prediction chart



## 🎯 **Objectives**

- Collect and monitor real-time air quality data  
- Aggregate sensor readings into meaningful zone-level insights  
- Provide an intuitive dashboard for users and authorities  
- Predict future AQI trends using machine learning  
- Support smart-city environmental management  


## 🧠 **Methodology & Approach**

Swaas Prahari uses a distributed IoT network to gather environmental parameters, which are processed through a serverless AWS pipeline for reliability and scalability. Raw data from sensors is ingested into DynamoDB and periodically aggregated by Lambda into daily/area-based summaries. These processed insights are served to the React dashboard via API Gateway. AI models are used to forecast future pollution levels based on historical trends. This combined approach ensures accurate, real-time, and predictive environmental intelligence.



## 🏆 **Overall Achievement**

The project demonstrates a fully integrated IoT–Cloud–AI ecosystem capable of real-time monitoring, multi-sensor aggregation, automated backend processing, and predictive analytics. It provides granular as well as area-level air quality insights, enabling users and authorities to make informed health and environmental decisions.



## 👥 **Benefits to Users**

- Live AQI data for their location  
- Sensor-wise and area-wise pollution breakdown  
- Early alerts through predictive modelling  
- Helps avoid exposure during bad air conditions  
- Municipal bodies can map hotspots and plan mitigation  



## 🔧 **Technology Stack**

### **Frontend**
- React + Vite  
- Axios  
- ShadCN UI / Recharts  
- Leaflet / Google Maps API  

### **Backend**
- AWS Lambda  
- API Gateway  
- DynamoDB  
- CloudWatch Scheduler  
- IoT Core MQTT Device Messaging  

### **AI / Data**
- Python  
- Time-series forecasting (ARIMA / LSTM)  
- Pandas, NumPy, Scikit-Learn  



## 🛠️ **Key Features**

- ✔ Real-time sensor data  
- ✔ Historical charts and trends  
- ✔ Area-level AQI aggregation  
- ✔ Sensor-location map view  
- ✔ AI-based pollution prediction  
- ✔ Scalable serverless architecture  
- ✔ Secure IoT device communication  

---


