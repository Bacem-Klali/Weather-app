import React, { useState } from 'react'

export default function WeatherObject() {

     const [Weather, setWeather] = useState({
        city: "Tunis",
        tempurature: 25,
        condition: 'ensoleille',
    })
    const updateTemurature = () => {
        setWeather( (prevWeather) => ({
            ...prevWeather,
            tempurature: prevWeather.tempurature + 1,
        }))
    }
    const changeCity = () => {
        setWeather( (prevCity) => ({
            ...prevCity,
            city: prevCity.city ? 'tunis' : 'Bizerte',
        }))
    }

  return (
   
        <div style={{ textAlign: 'center', marginTop: '40px'}}>
            <h2>meteo actuelle</h2>
            <p>Ville : {Weather.city}</p>
            <p>Tempurature : {Weather.tempurature}</p>
            <p>Condition : {Weather.condition}</p>

            <button onClick={updateTemurature}>Augmenter la tempurature</button>
            <button onClick={changeCity}>Changer la ville</button>
            <button >Changer la condition</button>

        </div>

  )
}
