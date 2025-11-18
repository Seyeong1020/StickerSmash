/*
app 폴더 안에 있는 애들은 
layout file이나 route file이어야해서 
별도의 폴더에 저장한 것임
*/
import { Image } from 'expo-image';
import { ImageSourcePropType, StyleSheet } from "react-native";

type Props = {
    imgSource: ImageSourcePropType;
};

export default function ImageViewer({imgSource}: Props){
    return <Image source={imgSource} style={styles.image}/>;
}

const styles = StyleSheet.create({
    image: {
        width: 320,
        height: 440,
        borderRadius: 18,
    },
});