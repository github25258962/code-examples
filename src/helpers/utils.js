import { Alert } from "react-native";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";

export const filterPlaces = (places, filter, searchText) => {
  let hasFilter = filter !== null;
  let hasSearchText =
    searchText != undefined && searchText != null && searchText.length > 0;

  if (hasSearchText) {
    searchText = searchText.toLowerCase();
  }

  if (places && (hasFilter || hasSearchText)) {
    return places.filter((place) => {
      if (hasFilter) {
        if (filter.activity_type_ids.length > 0) {
          if (!filter.activity_type_ids.includes(place.activity_type_id)) {
            return false;
          }
        }
        for (let j = 0; j < filter.search_tag_ids.length; ++j) {
          if (!place.search_tag_ids.includes(filter.search_tag_ids[j])) {
            return false;
          }
        }
        if (filter.price && place.price !== filter.price) {
          return false;
        }
      }
      if (hasSearchText) {
        let position = place.name.toLowerCase().indexOf(searchText);
        if (position < 0) {
          return false;
        }
      }
      return true;
    });
  }

  return places;
};

export const rectToFitPlaces = (places) => {
  let maxLon = -180.0;
  let minLon = 180.0;
  let maxLat = -180.0;
  let minLat = 180.0;
  for (let i = 0; i < places.length; ++i) {
    let lon = places[i].longitude;
    let lat = places[i].latitude;
    maxLon = Math.max(maxLon, lon);
    minLon = Math.min(minLon, lon);
    maxLat = Math.max(maxLat, lat);
    minLat = Math.min(minLat, lat);
  }

  return {
    latitude: minLat + (maxLat - minLat) * 0.5,
    longitude: minLon + (maxLon - minLon) * 0.5,
    latitudeDelta: (maxLat - minLat) * 2 + 0.1,
    longitudeDelta: (maxLon - minLon) * 2 + 0.05,
  };
};

export const rectToShowLocation = (place) => {
  return {
    latitude: place.latitude,
    longitude: place.longitude,
    latitudeDelta: 0.1,
    longitudeDelta: 0.05,
  };
};

export const distanceInMetersToStr = (distance) => {
  if (distance === null) {
    return null;
  }
  if (distance > 1000) {
    distance = distance * 0.001;
    return distance.toFixed(1).replace(/\./g, ",") + " км.";
  }
  return Math.ceil(distance * 0.1) * 10 + " м.";
};

export const distanceBetween = (left, right) => {
  if (!left || !right) {
    return null;
  }

  let lat1 = left.latitude;
  let lon1 = left.longitude;
  let lat2 = right.latitude;
  let lon2 = right.longitude;
  if (lat1 == null || lon1 == null || lat2 == null || lon2 == null) {
    return null;
  }
  if (lat1 == lat2 && lon1 == lon2) {
    return 0.0;
  }

  let radlat1 = (Math.PI * lat1) / 180;
  let radlat2 = (Math.PI * lat2) / 180;
  let theta = lon1 - lon2;
  let radtheta = (Math.PI * theta) / 180;
  let dist =
    Math.sin(radlat1) * Math.sin(radlat2) +
    Math.cos(radlat1) * Math.cos(radlat2) * Math.cos(radtheta);

  dist = Math.min(dist, 1);
  dist = Math.acos(dist);
  dist *= 180 / Math.PI;
  dist *= 60 * 1.1515;
  dist *= 1609.344;

  return dist;
};

export const randString = (length) => {
  var result = "";
  var characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  var charactersLength = characters.length;
  for (var i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
};

let is_showing_an_error = false;

export const showError = (error) => {
  if (!is_showing_an_error) {
    is_showing_an_error = true;
    let buttons = [
      {
        text: "OK",
        style: "cancel",
        onPress: () => {
          is_showing_an_error = false;
        },
      },
    ];
    Alert.alert("Произошла ошибка. Попробуйте позже", error.message, buttons);
    console.error(JSON.stringify(error));
  }
};

export const getPhoto = (title, completion) => {
  let options = {
    mediaType: "photo",
    cameraType: "back",
    maxWidth: 1024,
    maxHeight: 1024,
    quality: 0.5,
  };

  Alert.alert(
    title,
    "",
    [
      {
        text: "Сделать фото",
        onPress: () => {
          launchCamera(options, (response) => {
            completion(response.assets[0].uri);
          });
        },
      },
      {
        text: "Выбрать фото",
        onPress: () => {
          launchImageLibrary(options, (response) => {
            completion(response.assets[0].uri);
          });
        },
      },
      {
        text: "Отмена",
      },
    ],
    { cancelable: true },
  );
};
