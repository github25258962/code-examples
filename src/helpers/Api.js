import axios from "axios";

export const BASE_HOST = "app.com/";
export const API_BASE_URL = `https://api.${BASE_HOST}`;

export const urlForImageId = (image_id) => {
  if (image_id) {
    return API_BASE_URL + "v1/images/" + image_id + "/";
  }
  return null;
};

const _setupImagesForReviews = (reviews) => {
  for (let i = 0; i < reviews.length; ++i) {
    let review = reviews[i];
    review.avatar = urlForImageId(review.user_avatar_id);
    review.images = review.image_ids.map((img) => urlForImageId(img));
  }
};

const _setupImagesForPlaces = (places) => {
  for (let i = 0; i < places.length; ++i) {
    let place = places[i];
    let image_id = place.image_id;
    place.images = image_id ? [urlForImageId(image_id)] : [];

    if (place?.image_ids) {
      place.images = place.image_ids.map((img) => urlForImageId(img));
    }
  }
};

export function api_set_token(token) {
  if (token === "") {
    token = null;
  }
  axios.defaults.headers.common["X-Auth-Token"] = token;
}

export async function api_load_current_user() {
  let response = await axios.get(API_BASE_URL + "v1/users/current/");
  let data = response.data;
  let avatar_id = data.avatar_image_id;
  let avatar_url = avatar_id ? urlForImageId(avatar_id) : null;

  return {
    firstName: data.first_name,
    lastName: data.last_name,
    avatar: avatar_url,
    authType: data.auth_type,
    authInfo: data.auth_info,
    activities: data.selected_activity_type_ids,
  };
}

export async function api_load_startup() {
  const response = await axios.get(API_BASE_URL + "v1/startup/");

  let activity_types = response.data.activity_groups;
  let tags = response.data.search_tags;
  let countries = response.data.countries;
  let cities = [];
  let activities = [];

  for (let i = 0; i < countries.length; ++i) {
    let country = countries[i];
    let countryCities = country.cities;
    for (let j = 0; j < countryCities.length; ++j) {
      let city = countryCities[j];
      city.country = country.name;
      cities.push(city);
    }
  }

  for (let i = 0; i < activity_types.length; ++i) {
    let group = activity_types[i];
    let types = group.types;
    for (let j = 0; j < types.length; ++j) {
      let activity = types[j];
      activity.type = group.id;
      activities.push(activity);
    }
  }

  return {
    activity_types: activity_types,
    activities: activities,
    cities: cities,
    tags: tags,
  };
}

export async function api_send_sms(phone) {
  let clean_phone = phone.replace(/\D/g, "");

  await axios.post(
    API_BASE_URL + "v1/phones/verification-code/%2B" + clean_phone + "/"
  );
}

export async function api_verify_sms(phone, code) {
  let clean_phone = phone.replace(/\D/g, "");

  let response = await axios.post(
    API_BASE_URL +
    "v1/users/by-phone/?phone_number=%2B" +
    clean_phone +
    "&verification_code=" +
    code
  );

  return response.data.auth_token;
}

export async function api_login_with_service(state) {
  let response = await axios.post(
    API_BASE_URL + "v1/users/by-service/?redirect_token=" + state
  );
  return response.data.auth_token;
}

export async function api_login_apple(auth_info) {
  let json_str = JSON.stringify(auth_info);

  const data = new FormData();
  data.append("auth_info", json_str);

  await axios.post(API_BASE_URL + "v1/services/apple/", data);
}

export async function api_update_full_name(first_name, last_name) {
  await axios.put(
    API_BASE_URL +
    "v1/users/current/name?first_name=" +
    first_name +
    "&last_name=" +
    last_name
  );
}

export async function api_update_activities(ids) {
  let query = "";
  for (let i = 0; i < ids.length; ++i) {
    query += "selected_ids=" + ids[i] + (i + 1 < ids.length ? "&" : "");
  }
  await axios.put(API_BASE_URL + "v1/users/current/activities?" + query);
}

export async function api_update_avatar(image_uri) {
  if (image_uri == null) {
    return;
  }

  var data = new FormData();
  data.append("photo", {
    uri: image_uri,
    name: "avatar.jpg",
    type: "image/jpg",
  });

  await axios.put(API_BASE_URL + "v1/users/current/avatar/", data);
}

export async function api_change_favorite_place(place_id, is_favorite) {
  let url = API_BASE_URL + "v1/users/current/favorite/" + place_id;

  if (is_favorite) {
    await axios.post(url);
  } else {
    await axios.delete(url);
  }
}

export async function api_load_place_full_info(place_id) {
  try {
    let response = await axios.get(
      API_BASE_URL + "v1/places/" + place_id + "/"
    );
    let place = response.data;
    let image_ids = place.image_ids;
    place.images = image_ids ? image_ids.map((img) => urlForImageId(img)) : [];
    if (place.reviews) {
      _setupImagesForReviews(place.reviews);
    }
    return place;
  } catch (e) {
    console.log(e);
  }
}

export async function api_load_reviews_for_place_id(place_id, offset) {
  let response = await axios.get(
    API_BASE_URL +
    "v1/places/" +
    place_id +
    "/reviews/?offset=" +
    offset +
    "&limit=20"
  );
  let reviews = response.data;
  _setupImagesForReviews(reviews);
  return reviews;
}

export async function api_publish_review(place_id, num_stars, text, images) {
  let url =
    API_BASE_URL +
    "v1/places/" +
    place_id +
    "/reviews/?text=" +
    text +
    "&rating=" +
    num_stars;

  if (images.length > 0) {
    var data = new FormData();
    for (let i = 0; i < images.length; ++i) {
      data.append("photos", {
        uri: images[i],
        name: "image.jpg",
        type: "image/jpg",
      });
    }

    await axios.post(url, data);
  } else {
    await axios.post(url);
  }
}

export async function api_load_favorite_places() {
  let response = await axios.get(API_BASE_URL + "v1/users/current/favorite/");
  let places = response.data;

  for (let i = 0; i < places.length; ++i) {
    let place = places[i];
    place.images = place.image_ids.map((img) => urlForImageId(img));
    place.favorite = true;
  }

  return places;
}

export async function api_load_recommended_places(city_id) {
  let response = await axios.get(
    API_BASE_URL + "v1/cities/" + city_id + "/recommended-places/"
  );
  let places = response.data;

  _setupImagesForPlaces(places);

  return places;
}

export async function api_load_places(
  screen,
  filter,
  selected_city,
  in_visible_rect,
  in_user_location
) {
  let visible_rect = null;
  if (in_visible_rect) {
    visible_rect = {
      lat: in_visible_rect.latitude,
      long: in_visible_rect.longitude,
      dlat: in_visible_rect.latitudeDelta,
      dlong: in_visible_rect.longitudeDelta,
    };
  }
  let user_location = null;
  if (in_user_location) {
    user_location = {
      lat: in_user_location.latitude,
      long: in_user_location.longitude,
    };
  }

  let json = {
    visible_rect,
    user_location,
    selected_city,
    screen,
    filter,
  };

  console.debug("load plases by: ", json);

  let response = await axios.post(API_BASE_URL + "v1/places/", json);
  let places = response.data;

  _setupImagesForPlaces(places);

  return places;
}

export const axiosConfig = axios.defaults;
