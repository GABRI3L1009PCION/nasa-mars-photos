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
        backgroundColor: theme.colors.card,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    badgeText: { color: theme.colors.accent, fontSize: 12, fontWeight: '600' },
    title: { color: theme.colors.text, fontSize: 14, fontWeight: '700' },
    caption: { color: theme.colors.subtext, fontSize: 12 },
});