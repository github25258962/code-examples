export const DID_LOAD_STARTUP_DATA = "DID_LOAD_STARTUP_DATA";
export const DID_LOAD_CURRENT_USER = "DID_LOAD_CURRENT_USER";

export const SET_SELECTED_CITY_ACTION = "SET_SELECTED_CITY_ACTION";
export const SET_USER_LOCATION_ACTION = "SET_USER_LOCATION_ACTION";
export const SET_VISIBLE_RECT_ACTION = "SET_VISIBLE_RECT_ACTION";
export const SET_TOKEN_ACTION = "SET_TOKEN_ACTION";

export const SET_FILTER_TEXT_ACTION = "SET_FILTER_TEXT_ACTION";
export const SET_FILTER_ACTION = "SET_FILTER_ACTION";
export const SET_FILTER_TYPE_ACTION = "SET_FILTER_TYPE_ACTION";

export const TOGGLE_SEARCH_TAG_ACTION = "TOGGLE_SEARCH_TAG_ACTION";
export const OPEN_PLACE_ON_MAP_ACTION = "OPEN_PLACE_ON_MAP_ACTION";
export const SHOW_RECT_ON_MAP_ACTION = "SHOW_RECT_ON_MAP_ACTION";

export const DID_PUBLISH_COMMENT_ACTION = "DID_PUBLISH_COMMENT_ACTION";
export const DID_CHANGE_FAVORITES_ACTION = "DID_CHANGE_FAVORITES_ACTION";
export const DID_CHANGE_ACTIVE_TAB_ACTION = "DID_CHANGE_ACTIVE_TAB_ACTION";

export const didLoadStartupDataAction = (data) => {
  return { type: DID_LOAD_STARTUP_DATA, data };
};

export const didLoadCurrentUser = (user) => {
  return { type: DID_LOAD_CURRENT_USER, user };
};

export const setTokenAction = (token) => {
  return { type: SET_TOKEN_ACTION, token };
};

export const setFilterAction = (price, tags, activities) => {
  return { type: SET_FILTER_ACTION, price, tags, activities };
};

export const setSelectedCityAction = (city_id) => {
  return { type: SET_SELECTED_CITY_ACTION, city_id };
};

export const setFilterTextAction = (text) => {
  return { type: SET_FILTER_TEXT_ACTION, text };
};

export const setFilterTypeAction = (filter_type) => {
  return { type: SET_FILTER_TYPE_ACTION, filter_type };
};

export const setUserLocationAction = (user_location) => {
  return { type: SET_USER_LOCATION_ACTION, user_location };
};

export const setVisibleRectAction = (visible_rect) => {
  return { type: SET_VISIBLE_RECT_ACTION, visible_rect };
};

export const toggleSearchTagAction = (tag_id) => {
  return { type: TOGGLE_SEARCH_TAG_ACTION, tag_id };
};

export const didPublishCommentAction = () => {
  return { type: DID_PUBLISH_COMMENT_ACTION };
};

export const didChangeFavoritesAction = () => {
  return { type: DID_CHANGE_FAVORITES_ACTION };
};

export const openPlaceOnMapAction = (place) => {
  return { type: OPEN_PLACE_ON_MAP_ACTION, place };
};

export const showRectOnMapAction = (rect) => {
  return { type: SHOW_RECT_ON_MAP_ACTION, rect };
};

export const didChangeActiveTabAction = (tab_name) => {
  return { type: DID_CHANGE_ACTIVE_TAB_ACTION, tab_name };
};
