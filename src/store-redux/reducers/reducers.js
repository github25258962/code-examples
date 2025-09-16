import AsyncStorage from "@react-native-async-storage/async-storage";
import { api_set_token } from "../../helpers/Api";
import {
  DID_CHANGE_ACTIVE_TAB_ACTION,
  DID_CHANGE_FAVORITES_ACTION,
  DID_LOAD_CURRENT_USER,
  DID_LOAD_STARTUP_DATA,
  DID_PUBLISH_COMMENT_ACTION,
  OPEN_PLACE_ON_MAP_ACTION,
  SET_FILTER_ACTION,
  SET_FILTER_TEXT_ACTION,
  SET_FILTER_TYPE_ACTION,
  SET_SELECTED_CITY_ACTION,
  SET_TOKEN_ACTION,
  SET_USER_LOCATION_ACTION,
  SET_VISIBLE_RECT_ACTION,
  SHOW_RECT_ON_MAP_ACTION,
  TOGGLE_SEARCH_TAG_ACTION,
} from "../actions/actions";

export const kAuthToken = "@auth_token";
export const kSelectedCity = "@selected_city";

export const kEmptyNearMeFilter = {
  type: "near_me",
  text: null,
  price: null,
  search_tag_ids: [],
  activity_type_ids: [],
};

const initialState = {
  startup: {
    activity_types: [],
    activities: [],
    cities: [],
    tags: [],
  },
  current_user: {
    firstName: null,
    lastName: null,
    avatar: null,
    authType: null,
    authInfo: null,
    activities: [],
  },
  token: "",
  visible_rect: null,
  user_location: null,
  // visible_rect: {latitude: null, longitude: null, latitudeDelta: null, longitudeDelta: null},
  // user_location: {latitude: null, longitude: null},
  active_tab: "map",
  selected_city: null,
  filter: kEmptyNearMeFilter,
  did_publish_comment_counter: 0,
  did_change_favorites_counter: 0,
  open_place_on_map: null,
  show_rect_on_map: null,
};

export default (state = initialState, action) => {
  // LOGGING
  let _log = action;
  if (action.type === DID_LOAD_STARTUP_DATA) {
    _log = {
      type: DID_LOAD_STARTUP_DATA,
      activity_types: action.data.activity_types.length,
      activities: action.data.activities.length,
      cities: action.data.cities.length,
      tags: action.data.tags.length,
    };
  }
  console.log(JSON.stringify(_log));
  // END LOGGING

  switch (action.type) {
    case DID_LOAD_STARTUP_DATA:
      return { ...state, startup: action.data };

    case DID_LOAD_CURRENT_USER:
      return { ...state, current_user: action.user };

    case SET_VISIBLE_RECT_ACTION:
      return { ...state, visible_rect: action.visible_rect };

    case SET_USER_LOCATION_ACTION:
      return { ...state, user_location: action.user_location };

    case SET_TOKEN_ACTION:
      api_set_token(action.token);
      AsyncStorage.setItem(kAuthToken, action.token || "");
      return { ...state, token: action.token };

    case SET_SELECTED_CITY_ACTION:
      AsyncStorage.setItem(kSelectedCity, "" + action.city_id);
      return { ...state, selected_city: action.city_id };

    case SET_FILTER_ACTION:
      return {
        ...state,
        filter: {
          ...state.filter,
          price: action.price,
          search_tag_ids: action.tags,
          activity_type_ids: action.activities,
        },
      };

    case SET_FILTER_TYPE_ACTION:
      return {
        ...state,
        filter: { ...state.filter, type: action.filter_type },
      };

    case SET_FILTER_TEXT_ACTION:
      return {
        ...state,
        filter: { ...state.filter, text: action.text },
      };

    case TOGGLE_SEARCH_TAG_ACTION:
      let tags = state.filter.search_tag_ids;
      if (tags.includes(action.tag_id)) {
        tags = tags.filter((id) => id !== action.tag_id);
      } else {
        tags = [...tags, action.tag_id];
      }
      return {
        ...state,
        filter: { ...state.filter, search_tag_ids: tags },
      };

    case DID_PUBLISH_COMMENT_ACTION:
      return {
        ...state,
        did_publish_comment_counter: state.did_publish_comment_counter + 1,
      };

    case DID_CHANGE_FAVORITES_ACTION:
      return {
        ...state,
        did_change_favorites_counter: state.did_change_favorites_counter + 1,
      };

    case OPEN_PLACE_ON_MAP_ACTION:
      return { ...state, open_place_on_map: action.place };

    case SHOW_RECT_ON_MAP_ACTION:
      return { ...state, show_rect_on_map: action.rect };

    case DID_CHANGE_ACTIVE_TAB_ACTION:
      return { ...state, active_tab: action.tab_name };
  }
  return state;
};
