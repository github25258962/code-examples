import React, { useMemo } from "react";
import { Image, TouchableOpacity, StyleSheet } from "react-native";
import { useSelector } from "react-redux";

const FilterButton = ({ onPress, style }) => {
  const filter = useSelector((state) => state.main.filter);
  const hasFilters = useMemo(() => {
    return (
      filter.price > 0 ||
      filter.search_tag_ids.length > 0 ||
      filter.activity_type_ids.length > 0
    );
  }, [filter]);

  return (
    <TouchableOpacity
      style={{ ...styles.filterButton, ...style }}
      onPress={onPress}
    >
      <Image
        source={
          hasFilters
            ? require("../../assets/images/filter-on.png")
            : require("../../assets/images/filter-off.png")
        }
        style={{ width: 20, height: 20 }}
        resizeMode="contain"
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  filterButton: {
    justifyContent: "center",
    alignItems: "center",
  },
});

export default FilterButton;
