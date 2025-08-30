import React from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    ActivityIndicator,
    RefreshControl,
} from 'react-native';
import { theme } from '../theme';
import PhotoCard from '../components/PhotoCard';
import { fetchCuriosityPhotos } from '../api';

export default function GalleryScreen({ navigation }) {
    const [photos, setPhotos] = React.useState([]);
    const [page, setPage] = React.useState(1);
    const [loading, setLoading] = React.useState(true);
    const [loadingMore, setLoadingMore] = React.useState(false);
    const [refreshing, setRefreshing] = React.useState(false);
    const [error, setError] = React.useState(null);

    const abortRef = React.useRef(null);

    const load = React.useCallback(
        async (reset = false) => {
            if (abortRef.current) abortRef.current.abort();
            const controller = new AbortController();
            abortRef.current = controller;

            try {
                if (reset) {
                    setRefreshing(true);
                    setPage(1);
                } else if (page === 1) {
                    setLoading(true);
                } else {
                    setLoadingMore(true);
                }

                const nextPage = reset ? 1 : page;
                const data = await fetchCuriosityPhotos({
                    page: nextPage,
                    signal: controller.signal,
                });

                setPhotos((prev) => (reset ? data : [...prev, ...data]));
                setError(null);
            } catch (e) {
                setError(e.message);
            } finally {
                setLoading(false);
                setLoadingMore(false);
                setRefreshing(false);
            }
        },
        [page]
    );

    React.useEffect(() => { load(true); }, []);
    React.useEffect(() => { if (page > 1) load(false); }, [page]);

    const loadMore = () => {
        if (loading || loadingMore || refreshing) return;
        setPage((p) => p + 1);
    };

    const renderItem = ({ item }) => (
        <PhotoCard
            photo={item}
            onPress={() => navigation.navigate('PhotoDetail', { photo: item })}
        />
    );

    if (loading && !refreshing) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" />
                <Text style={styles.help}>Cargando fotos del rover Curiosity…</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {error && (
                <View style={styles.errorBox}>
                    <Text style={styles.errorText}>Ocurrió un error: {error}</Text>
                    <Text style={styles.errorText}>Desliza hacia abajo para reintentar.</Text>
                </View>
            )}

            <FlatList
                data={photos}
                keyExtractor={(item) => String(item.id)}
                renderItem={renderItem}
                numColumns={2}               // pon 1 si prefieres cards grandes en una sola columna
                onEndReachedThreshold={0.4}
                onEndReached={loadMore}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    padding: theme.spacing(1.5),
                    gap: theme.spacing(1.5),
                }}
                columnWrapperStyle={{ gap: theme.spacing(1.5) }}
                ListFooterComponent={
                    loadingMore ? <ActivityIndicator style={{ margin: 16 }} /> : null
                }
                refreshControl={
                    <RefreshControl
                        tintColor={theme.colors.text}
                        refreshing={refreshing}
                        onRefresh={() => load(true)}
                    />
                }
                ListEmptyComponent={
                    !loading && !error ? (
                        <View style={styles.center}>
                            <Text style={styles.help}>No hay resultados para esta fecha.</Text>
                        </View>
                    ) : null
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.bg },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.colors.bg,
        padding: 24,
    },
    help: { color: theme.colors.subtext, marginTop: 12, textAlign: 'center' },
    errorBox: {
        margin: theme.spacing(1),
        backgroundColor: theme.colors.surface,
        padding: theme.spacing(1),
        borderRadius: theme.radius.md,
        borderWidth: 1,
        borderColor: theme.colors.danger,
    },
    errorText: { color: theme.colors.text },
})