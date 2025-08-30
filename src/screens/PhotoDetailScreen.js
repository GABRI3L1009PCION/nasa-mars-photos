import React from 'react';
import { View, Text, StyleSheet, ScrollView, Share, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { theme } from '../theme';

export default function PhotoDetailScreen({ route }) {
    const { photo } = route.params;

    const onShare = async () => {
        try {
            await Share.share({
                message: `Foto del rover ${photo?.rover?.name} (${photo?.earth_date}): ${photo?.img_src}`,
            });
        } catch { }
    };

    return (
        <ScrollView style={styles.container} contentInsetAdjustmentBehavior="automatic">
            <Image
                source={{ uri: photo.img_src }}
                style={styles.image}
                contentFit="contain"
                transition={200}
            />

            <View style={styles.meta}>
                <Text style={styles.title}>Rover: {photo?.rover?.name}</Text>
                <Text style={styles.item}>Fecha en la Tierra: <Text style={styles.value}>{photo?.earth_date}</Text></Text>
                <Text style={styles.item}>Cámara: <Text style={styles.value}>{photo?.camera?.full_name} ({photo?.camera?.name})</Text></Text>
                <Text style={styles.item}>Sol (día marciano): <Text style={styles.value}>{photo?.sol}</Text></Text>
                <Text style={styles.item}>Landing date: <Text style={styles.value}>{photo?.rover?.landing_date}</Text></Text>
                <Text style={styles.item}>Launch date: <Text style={styles.value}>{photo?.rover?.launch_date}</Text></Text>
                <Text style={styles.item}>Status: <Text style={styles.value}>{photo?.rover?.status}</Text></Text>

                <Pressable onPress={onShare} style={styles.shareBtn} android_ripple={{ color: '#00000033' }}>
                    <Text style={styles.shareText}>Compartir</Text>
                </Pressable>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.bg },
    image: { width: '100%', aspectRatio: 1, backgroundColor: theme.colors.card },
    meta: {
        padding: theme.spacing(2),
        gap: 8,
        backgroundColor: theme.colors.card,
        borderTopLeftRadius: theme.radius.xl,
        borderTopRightRadius: theme.radius.xl,
        borderTopWidth: 1,
        borderLeftWidth: 1,
        borderRightWidth: 1,
        borderColor: theme.colors.border,
        marginTop: -theme.radius.xl,
    },
    title: { color: theme.colors.text, fontSize: 18, fontWeight: '800', marginBottom: 4 },
    item: { color: theme.colors.subtext, fontSize: 14 },
    value: { color: theme.colors.accent, fontWeight: '700' },
    shareBtn: {
        marginTop: theme.spacing(1.5),
        backgroundColor: theme.colors.primary,
        paddingVertical: 12,
        borderRadius: theme.radius.lg,
        alignItems: 'center',
    },
    shareText: { color: '#0b1020', fontWeight: '800', letterSpacing: 0.4 },
});