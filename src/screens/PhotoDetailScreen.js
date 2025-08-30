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
                <View style={styles.row}>
                    <View style={styles.chip}><Text style={styles.chipText}>{photo?.camera?.name}</Text></View>
                    <View style={styles.chip}><Text style={styles.chipText}>Sol {photo?.sol}</Text></View>
                </View>

                <Text style={styles.title}>Rover: {photo?.rover?.name}</Text>
                <Text style={styles.item}>Fecha en la Tierra: <Text style={styles.value}>{photo?.earth_date}</Text></Text>
                <Text style={styles.item}>Cámara: <Text style={styles.value}>{photo?.camera?.full_name} ({photo?.camera?.name})</Text></Text>
                <Text style={styles.item}>Aterrizaje: <Text style={styles.value}>{photo?.rover?.landing_date}</Text></Text>
                <Text style={styles.item}>Lanzamiento: <Text style={styles.value}>{photo?.rover?.launch_date}</Text></Text>
                <Text style={styles.item}>Estado: <Text style={styles.value}>{photo?.rover?.status}</Text></Text>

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
    row: { flexDirection: 'row', gap: 8, marginBottom: 6 },
    chip: {
        backgroundColor: theme.colors.accent,
        borderRadius: 999,
        paddingVertical: 4,
        paddingHorizontal: 10,
    },
    chipText: { color: '#0b0b0b', fontWeight: '900', fontSize: 12 },
    title: { color: theme.colors.text, fontSize: 20, fontWeight: '900', marginBottom: 6 },
    item: { color: theme.colors.subtext, fontSize: 14, lineHeight: 20 },
    value: { color: theme.colors.accent, fontWeight: '800' },
    shareBtn: {
        marginTop: theme.spacing(2),
        backgroundColor: theme.colors.primary,
        paddingVertical: 14,
        borderRadius: theme.radius.lg,
        alignItems: 'center',
        // sombrita
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    shareText: { color: '#0b0b0b', fontWeight: '900', letterSpacing: 0.4 },
});