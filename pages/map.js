import React from 'react'
import Radar from 'radar-sdk-js';
import 'radar-sdk-js/dist/radar.css';
import { useEffect } from 'react';

const map = () => {

  useEffect(() => {
    Radar.initialize('prj_test_pk_ef386b49df9485deaf2af0f98ae60023543d8d11', {
      /* custom options here */
    });
  }, [])


  Radar.autocomplete({
    query: 'jaipur',
    near: {
      latitude: 20,
      longitude: 77
    },
    limit: 10
  }).then((result) => {
    const { addresses } = result;
    console.log(addresses)
    // do something with addresses
  })
    .catch((err) => {
      // handle error
    });




  return (
    <></>
  )
}

export default map












// import React from "react";

// import { GoogleMap, Marker, InfoWindow } from "@react-google-maps/api";

// let coords = [];

// class Map extends React.Component {
//   state = {
//     center: { lat: -33.867, lng: 151.195 },
//     coordsResult: []
//   };

//   onMapLoad = map => {
//     let request = {
//       query: "jaipur",
//       fields: ["name", "geometry"]
//     };

//     let service = new window.google.maps.places.PlacesService(map);

//     service.findPlaceFromQuery(request, (results, status) => {
//       if (status === window.google.maps.places.PlacesServiceStatus.OK) {
//         for (var i = 0; i < results.length; i++) {
//           coords.push(results[i]);
//         }

//         this.setState({
//           center: results[0].geometry.location,
//           coordsResult: coords
//         });
//       }
//     });
//   };

//   render() {
//     return (
//       <div>
//         <GoogleMap
//           center={this.state.center}
//           zoom={13}
//           onLoad={map => this.onMapLoad(map)}
//           mapContainerStyle={{ height: "400px", width: "800px" }}
//         >
//           {
//             this.state.coordsResult.map(function (results, i) {
//               return (
//                 <Marker key={i} position={results.geometry.location}>
//                   <InfoWindow
//                     options={{ maxWidth: 300 }}>

//                     <span>{results.name}</span>

//                   </InfoWindow>
//                 </Marker>
//               );
//             })}
//         </GoogleMap>
//       </div>
//     );
//   }
// }

// export default Map;



