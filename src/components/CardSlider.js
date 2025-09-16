import React, { useState, useEffect } from "react";
import { View, StyleSheet, Image, Dimensions } from "react-native";
import Carousel, { Pagination } from "react-native-snap-carousel-v4";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

const CardImagesSlider = (props) => {
  const [images, setImages] = useState([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const renderCarouselItem = ({ item }) => {
    return (
      <View style={{ flex: 1 }}>
        <Image style={styles.cardImage} source={item} />
      </View>
    );
  };
  useEffect(() => {
    let tmp = props?.images?.map((i) => {
      return { uri: i };
    });
    if (tmp?.length > 0) {
      setImages(tmp);
    } else {
      setImages([require("../../assets/images/placeholder.png")]);
    }
  }, [props.images]);

  return (
    <View>
      <Carousel
        layout={"default"}
        data={images}
        renderItem={renderCarouselItem}
        sliderWidth={SCREEN_WIDTH}
        itemWidth={SCREEN_WIDTH}
        containerCustomStyle={styles.carouselContainer}
        onSnapToItem={setSelectedImageIndex}
        useScrollView={true}
        inactiveSlideScale={1}
        inactiveSlideOpacity={1}
      />
      <Pagination
        containerStyle={styles.pagination}
        dotsLength={images.length}
        activeDotIndex={selectedImageIndex}
        dotStyle={{
          width: 240.0 / (images.length + 1),
          height: 3,
          marginHorizontal: 0,
          backgroundColor: "white",
        }}
        inactiveDotOpacity={0.4}
        inactiveDotScale={1}
      />
    </View>
  );
};

export default CardImagesSlider;

const styles = StyleSheet.create({
  carouselContainer: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT * 0.5,
  },
  cardImage: {
    flex: 1,
    backgroundColor: "#eee",
  },
  pagination: {
    marginTop: -50,
    marginLeft: 15,
    marginRight: 15,
  },
});
