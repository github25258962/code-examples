import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  ScrollView,
} from "react-native";
import Carousel from "react-native-snap-carousel-v4";
import { Marker } from "react-native-maps";
import IconFR from "../../components/IconFR";
import IconFA from "../../components/IconFA";
import colors from "../../constants/colors";
import fonts from "../../constants/fonts";
import RoundButton from "../components/RoundButton";
import PlaceTile from "../components/PlaceTile";
import { useDispatch, useSelector } from "react-redux";
import SearchBar from "../components/SearchBar";
import TagsBar from "../components/TagsBar";
import PlaceShortInfo from "../components/PlaceShortInfo";
import Animated from "react-native-reanimated";
import { useLocation } from "../../helpers/location";
import styles from './styles';
import {
  setUserLocationAction,
  setVisibleRectAction,
} from "../../store/actions/actions";
import { api_load_places, api_load_recommended_places } from "../../helpers/Api";
import { rectToShowLocation, showError } from "../../helpers/utils";
import MapView from "react-native-map-clustering";
import GroupShortInfo from "../../components/GroupShortInfo";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");
const PLACE_TILE_WIDTH = Math.round(SCREEN_WIDTH - 60);

const MapScreen = (props) => {
  const mapRef = useRef();
  const dispatch = useDispatch();

  const [mapRegion, setMapRegion] = useState(null);

  const mapRegionVersion = useRef(0);
  useEffect(() => {
    mapRegionVersion.current = mapRegionVersion.current + 1;
    let version = mapRegionVersion.current;
    let region = mapRegion;
    setTimeout(() => {
      if (version === mapRegionVersion.current) {
        dispatch(setVisibleRectAction(region));
      }
    }, 300);
  }, [mapRegion]);

  const [places, setPlaces] = useState([]);
  const [placesMap, setPlacesMap] = useState(new Map());
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [selectedCluster, setSelectedCluster] = useState(0);
  const [recommendedPlaces, setRecommendedPlaces] = useState([]);
  const active_tab = useSelector((state) => state.main.active_tab);
  const cities = useSelector((state) => state.main.startup.cities);
  const filter = useSelector((state) => state.main.filter);
  const selected_city = useSelector((state) => state.main.selected_city);
  const visible_rect = useSelector((state) => state.main.visible_rect);
  const user_location = useSelector((state) => state.main.user_location);
  const activities = useSelector((state) => state.main.startup.activities);
  const should_open_place = useSelector(
    (state) => state.main.open_place_on_map
  );
  const should_show_rect = useSelector((state) => state.main.show_rect_on_map);
  const activity_types = useSelector(
    (state) => state.main.startup.activity_types
  );
  const didFocusOnUserLocation = useRef(false);

  const { getLocation } = useLocation(
    (granted) => {
      console.log("Permission granted:", granted);
    },
    (location) => {
      let clean = location
        ? {
          longitude: location.coords.longitude,
          latitude: location.coords.latitude,
        }
        : null;
      dispatch(setUserLocationAction(clean));

      if (!didFocusOnUserLocation.current) {
        let rect = null;
        if (clean) {
          rect = rectToShowLocation(clean);
        } else if (selected_city) {
          let city = cities.find((item) => item.id === selected_city);
          rect = {
            latitude: city.latitude,
            longitude: city.longitude,
            latitudeDelta: 0.5,
            longitudeDelta: 0.25,
          };
        }
        setMapRegion(rect);
        didFocusOnUserLocation.current = true;
      }
    }
  );

  useEffect(() => {
    getLocation();
  }, []);

  useEffect(() => {
    if (should_open_place) {
      setSelectedPlace(should_open_place);
    }
  }, [should_open_place]);

  useEffect(() => {
    if (should_show_rect) {
      mapRef.current.animateToRegion(should_show_rect);
    }
  }, [should_show_rect]);

  useEffect(() => {
    if (visible_rect == null || active_tab != "map") {
      return;
    }
    let filterCopy = { ...filter };
    filterCopy.type = "visible_rect";
    api_load_places(
      "map",
      filterCopy,
      selected_city,
      visible_rect,
      user_location
    )
      .then((res) => {
        setPlaces(res);

        const newPlacesMap = new Map();
        res.forEach((v) => {
          newPlacesMap.set(v.id, v);
        });

        setPlacesMap(newPlacesMap);
      })
      .catch((error) => {
        console.log("<ERROR> MAP LOAD PLACES: " + error);
        showError(error);
      });
  }, [filter, selected_city, visible_rect, active_tab, user_location]);
  useEffect(() => {
    setRecommendedPlaces([]);
    console.log(
      "<LOG> MAP LOAD RECOMMENDED BY selected_city: " + selected_city
    );
    api_load_recommended_places(selected_city)
      .then((places) => {
        setRecommendedPlaces(places);
      })
      .catch((error) => {
        console.log("<ERROR> MAP LOAD RECOMMENDED: " + error);
        showError(error);
      });
  }, [selected_city, selectedPlace]);

  const getActivityInfo = (type) => {
    let act = activities?.find((i) => i?.id === type);
    let act_type = activity_types?.find((i) => act && i.id === act.type);
    return {
      name: act ? act.name : "...",
      icon: act_type ? act_type.icon : "?",
    };
  };

  const renderPlaceMarker = (place) => {
    let activityInfo = getActivityInfo(place.activity_type_id);
    let isSelected = selectedPlace !== null && selectedPlace.id === place.id;
    let color = isSelected ? colors.fail : colors.regular;
    return (
      <Marker
        key={place?.id}
        id={place?.id}
        tracksViewChanges={false}
        onPress={setSelectedPlace.bind(this, place)}
        coordinate={{ latitude: place.latitude, longitude: place.longitude }}
      >
        <View style={{ alignItems: "center" }}>
          <View
            style={{
              ...styles.markerContainer,
              backgroundColor: color,
            }}
          >
            <IconFA icon={activityInfo.icon} style={styles.markerIcon} />
          </View>
          <Text
            style={{
              ...styles.markerText,
              color: color,
              lineHeight: 12,
              fontFamily: isSelected ? fonts.bold : fonts.regular,
            }}
          >
            {activityInfo.name}
          </Text>
        </View>
      </Marker>
    );
  };

  const showCurrentLocation = () => {
    if (user_location) {
      mapRef.current.animateToRegion(rectToShowLocation(user_location));
    }
  };

  const onSearchPressed = () => {
    props.navigation.navigate("SearchScreen");
  };
  const onFilterPressed = () => {
    props.navigation.navigate("FilterScreen");
  };
  const onSelectCityPress = () => {
    props.navigation.navigate("SelectCityScreen");
  };
  const onShowPlace = (place) => {
    props.navigation.navigate("CardScreen", { place: place });
  };

  const handleClusterPress = (clusterId, _markers) => {
    const placesInCluster = [];

    for (const marker of _markers) {
      if (placesMap.has(marker.properties.id)) {
        const poi = placesMap.get(marker.properties.id);

        placesInCluster.push(poi);
      }
    }

    setSelectedPlace(placesInCluster);
    setSelectedCluster(clusterId?.properties?.cluster_id ?? 1);
  };

  useEffect(() => {
    if (!selectedPlace) {
      setSelectedCluster(null);
    }
  }, [selectedPlace]);

  return (
    <View style={{ ...styles.root, ...props.style }}>
      <MapView
        ref={mapRef}
        extent={256}
        preserveClusterPressBehavior={true}
        edgePadding={{ left: 50, right: 50, top: 50, bottom: 50 }}
        style={{ flex: 1 }}
        clusterFontFamily={fonts.medium}
        clusterTextColor="#FFFFFF"
        clusteringEnabled={true}
        spiderLineColor="transparent"
        clusterColor={colors.regular}
        initialRegion={
          mapRegion ?? {
            latitude: 55.750437,
            longitude: 37.624109,
            latitudeDelta: 8.5,
            longitudeDelta: 8.5,
          }
        }
        selectedClusterId={selectedCluster}
        onRegionChangeComplete={setMapRegion}
        onClusterPress={handleClusterPress}
        renderCluster={({ id, geometry, onPress, properties }) => {
          const points = properties.point_count;
          return (
            <Marker
              key={`cluster-${id}`}
              coordinate={{
                longitude: geometry.coordinates?.[0],
                latitude: geometry.coordinates?.[1],
              }}
              onPress={onPress}
            >
              <View
                style={{
                  width: 56,
                  height: 56,
                  backgroundColor:
                    Array.isArray(selectedPlace) && selectedCluster === id
                      ? colors.fail
                      : colors.regular,
                  borderRadius: 50,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    fontSize: 20,
                    color: "#FFFFFF",
                    textAlign: "center",
                    fontFamily: fonts.medium,
                  }}
                >
                  {points}
                </Text>
              </View>
            </Marker>
          );
        }}
      >
        {user_location ? (
          <Marker
            image={require("../../assets/images/user_location.png")}
            coordinate={user_location}
            zIndex={1000}
          />
        ) : null}
        {places.map((item) => renderPlaceMarker(item))}
      </MapView>

      <View pointerEvents="box-none" style={styles.topCoverContainer}>
        <SafeAreaView />
        <SearchBar onSearch={onSearchPressed} onFilter={onFilterPressed} />
        <TagsBar />
      </View>
      <View pointerEvents="box-none" style={styles.bottomCoverContainer}>
        <View
          style={{
            alignSelf: "flex-end",
            marginRight: SCREEN_WIDTH * 0.044,
            marginBottom: SCREEN_HEIGHT * 0.04,
          }}
        >
          <RoundButton
            style={{ width: 48, height: 48, marginBottom: 12 }}
            onPress={onSelectCityPress}
          >
            <IconFR
              icon={user_location ? "ok-fill" : "unknown"}
              style={{
                color: user_location ? colors.success : colors.fail,
                fontSize: 25,
              }}
            />
          </RoundButton>
          {user_location ? (
            <RoundButton
              style={{ width: 48, height: 48 }}
              onPress={showCurrentLocation}
            >
              <IconFR
                icon="target"
                style={{ color: colors.regular, fontSize: 20 }}
              />
            </RoundButton>
          ) : null}
        </View>
        <View
          pointerEvents="box-none"
          style={{
            width: "100%",
            height: SCREEN_HEIGHT * 0.17,
          }}
        >
          {recommendedPlaces.length > 0 ? (
            <Carousel
              layout={"default"}
              data={recommendedPlaces}
              sliderWidth={SCREEN_WIDTH}
              itemWidth={PLACE_TILE_WIDTH}
              inactiveSlideOpacity={1}
              // containerCustomStyle={{ overflow: 'visible' }}
              renderItem={({ item }) => {
                return (
                  <PlaceTile
                    style={{ height: 106 }}
                    place={item}
                    onPress={onShowPlace.bind(this, item)}
                  />
                );
              }}
            />
          ) : null}
        </View>
      </View>
      {selectedPlace && (
        <ScrollView
          style={{
            ...styles.selectedPlaceContainer,
            height:
              Array.isArray(selectedPlace) && selectedPlace.length > 9
                ? "95%"
                : "auto",
          }}
          showsVerticalScrollIndicator={true}
        >
          <Animated.View
            style={Array.isArray(selectedPlace) ? styles.pt40 : styles.pt18}
          >
            {!Array.isArray(selectedPlace) ? (
              <View
                style={{
                  backgroundColor: colors.light,
                  position: "absolute",
                  top: 8,
                  left: (SCREEN_WIDTH - 30) * 0.5,
                  height: 3,
                  width: 30,
                  borderRadius: 100,
                }}
              />
            ) : null}
            {Array.isArray(selectedPlace) ? (
              selectedPlace?.map((item, _idx) => (
                <GroupShortInfo
                  key={_idx}
                  place={item}
                  onPressNavigate={onShowPlace.bind(this, item)}
                />
              ))
            ) : (
              <PlaceShortInfo
                place={selectedPlace}
                onPressNavigate={onShowPlace.bind(this, selectedPlace)}
              />
            )}
          </Animated.View>
          {!Array.isArray(selectedPlace) ? (
            <TouchableOpacity
              onPress={setSelectedPlace.bind(this, null)}
              style={styles.clearButton}
            >
              <View style={styles.clearButtonIcon}>
                <Text style={styles.clearButtonIconText}>×</Text>
              </View>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={setSelectedPlace.bind(this, null)}
              style={styles.listOfActivitiesContainer}
            >
              <View style={styles.listOfActivities}>
                <Text style={styles.listOfActivitiesText}>
                  Список активностей
                </Text>
                <Text style={styles.closeIcon}>×</Text>
              </View>
            </TouchableOpacity>
          )}
        </ScrollView>
      )}
    </View>
  );
};


export default MapScreen;
