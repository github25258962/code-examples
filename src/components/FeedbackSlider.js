import {
  StyleSheet,
  View,
  Text,
  Dimensions,
  Image,
  TouchableOpacity,
} from "react-native";
import React from "react";
import Carousel from "react-native-snap-carousel-v4";
import fonts from "../constants/fonts";
import colors from "../constants/colors";

const SLIDER_WIDTH = Dimensions.get("window").width;
const ITEM_WIDTH = Math.round(SLIDER_WIDTH - 100);

const FeedbackSlider = ({ onShowReviews, reviews }) => {
  const renderCarouselItem = ({ item }) => {
    return (
      <TouchableOpacity onPress={onShowReviews.bind(this, [item])}>
        <View style={styles.itemContainer}>
          <View style={styles.topCont}>
            <Image
              source={{ uri: item.avatar }}
              style={{
                width: 52,
                height: 52,
                borderRadius: 26,
                backgroundColor: "#eee",
              }}
            />

            <View style={styles.topText}>
              <Text style={styles.topTextLogo}>{item.user_name}</Text>
              <Text style={styles.topTextLast}>{item.date}</Text>
            </View>
          </View>
          <Text style={styles.itemContainerText} numberOfLines={4}>
            {item.text}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <Carousel
      layout={"default"}
      data={reviews}
      renderItem={renderCarouselItem}
      sliderWidth={SLIDER_WIDTH}
      itemWidth={ITEM_WIDTH}
      inactiveSlideScale={1}
      inactiveSlideOpacity={1}
      activeSlideAlignment={"start"}
    />
  );
};

export default FeedbackSlider;

const styles = StyleSheet.create({
  carouselContainer: {
    marginTop: 20,
    paddingLeft: 16,
  },
  itemContainer: {
    borderWidth: 1,
    borderColor: "#DDDDDD",
    marginRight: 20,
    borderRadius: 16,
    paddingLeft: 10,
    paddingRight: 10,
    paddingTop: 10,
    paddingBottom: 25,
  },
  topCont: {
    flexDirection: "row",
    alignItems: "center",
    color: colors.regular,
  },
  topText: {
    paddingLeft: 12,
  },
  topTextLogo: {
    fontFamily: fonts.bold,
    fontSize: 16,
  },
  topTextLast: {
    fontSize: 12,
    color: "#96A4AE",
    fontFamily: fonts.medium,
  },
  itemContainerText: {
    color: colors.light,
    fontSize: 13,
    marginTop: 15,
  },
});
