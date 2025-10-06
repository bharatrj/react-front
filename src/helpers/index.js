/**
 * Helpers Functions
 */
import { callRestAPI } from 'Store/ReduxHelper'
import Config from 'Config'

/**
 * return device info
 */
export function getDeviceInfo(callback) {

    let device = {};

    device.colorDepth = window.screen.colorDepth;
    device.pixelDepth = window.screen.pixelDepth;
    device.width = window.screen.width;
    device.height = window.screen.height;

    if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                device.latitude = position.coords.latitude;
                device.longitude = position.coords.longitude;
                device.accuracy = position.coords.accuracy;
                device.speed = position.coords.speed;
                callback(device)
            },
            (err) => {
                console.log("geolocation err : ", err.message);
                device.latitude = 0;
                device.longitude = 0;
                device.accuracy = 0;
                device.speed = 0;
                callback(device)
            },
            { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
        );
    } else {
        console.log("Geolocation is not supported by your browser.");
    }
}

/**
* get security token from api and stored in localstorage
*/
export function setSessionToken() {

    try {

        if (!localStorage.getItem("front_access_token"))
            getDeviceInfo(function (device) {
                callRestAPI('post', Config.BackEndURL + '/token/access-token', device)
                    .then(function (res) {
                        localStorage.setItem('front_access_token', res.response.token_id);
                        localStorage.setItem('front_refresh_token', res.response.token_refresh);
                    }).catch(function (err) {
                        localStorage.setItem('front_refresh_token', 'refresh_bharat');
                        localStorage.setItem('front_access_token', 'Bharat_Jograna');
                    });
            });
    } catch (error) {

        localStorage.setItem('front_refresh_token', 'refresh_bharat');
        localStorage.setItem('front_access_token', 'Bharat_Jograna');
        console.log("Geolocation is not supported by your browser try catch error : ", error);
    }
}
