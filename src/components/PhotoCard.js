import React from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { theme } from '../theme';

export default function PhotoCard({ photo, onPress }) {
    return (
        <Pressable onPress={onPress} style={styles.card} android_ripple={{ color: '#00000033' }}>
            <Image
                source={{ uri: photo.img_src }}
                style={styles.image}
                contentFit="cover"
                transition={200}
                cachePolicy="memory-disk"
            />
            <View style={styles.metaWrap}>
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>{photo.camera?.name}</Text>
                </View>
                <Text style={styles.title}>ID #{photo.id}</Text>
                <Text style={styles.caption}>{photo.rover?.name} · {photo.earth_date}</Text>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.lg,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: theme.colors.border,
        // sombras
        elevation: 6, // Android
        shadowColor: '#000', // iOS
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
    },
    image: {
        width: '100%',
        aspectRatio: 1,
    },
    metaWrap: {
        padding: theme.spacing(1),
        gap: 4,
    },
    badge: {
        alignSelf: 'flex-start',
        backgroundColor: theme.colors.accent, // antes: theme.colors.card
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 999,
        borderWidth: 0, // quitamos borde
    },
    badgeText: { color: '#0b0b0b', fontSize: 12, fontWeight: '700' },
    title: { color: theme.colors.text, fontSize: 16, fontWeight: '800' }, // antes 14/700
    caption: { color: theme.colors.subtext, fontSize: 12 },
});