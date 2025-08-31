import React, { useState } from 'react'
import { BiSolidOffer } from 'react-icons/bi'
import { CiSearch } from 'react-icons/ci'
import { HiChevronDown } from 'react-icons/hi'
import { IoCartOutline, IoHelpBuoyOutline } from 'react-icons/io5'
import { RxCaretDown, RxCross1 } from 'react-icons/rx'
import { SlUser } from 'react-icons/sl'
import { TbCurrentLocation } from 'react-icons/tb'
import "./Header.css";
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'



export default function Header() {
    const [toggle, setToggle] = useState(False);


    const getCurrentLocation = () => {
        if (!navigator.geolocation) {
            alert("Geolocation not supported by your browser.")
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;
                let positions = {
                    latitude,
                    longitude,
                };
                localStorage.setItem("coordinates", JSON.stringify(positions));

                try {
                    const response = await fetch(
                        `https://us1.locationiq.com/v1/reverse?key=pk.2c3354e4d97aaaa9f7d5d3fe2c7dd396&lat=${latitude}&lon=${longitude}&format=json&`
                    );
                    const data = await response.json();
                    const address = data.address || {};
                    const city = address.suburb ||
                        address.neighbourhood ||
                        address.city_district ||
                        address.city ||
                        address.town ||
                        address.village ||
                        address.county ||
                        "Unknown";

                    const state = address.state || "";
                    const country = address.country || "";
                    const locationString = `${city},${state},${country}`;
                    alert(`Your Location: ${locationString}`);
                    localStorage.setItem("location", locationString);
                }
                catch (error) {
                    console.log("Error fetching location:", error);
                    alert("Could not fetch location details.");

                }
            },
            (error) => {
                alert("Location access denied or unavailable.")
            }
        );


    }



    return (
        <div>

        </div>
    )
}
