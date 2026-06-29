import { type ReactNode } from 'react';
import {
    Modal,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

const COLORS = {
    navy: '#0D1B2A',
    brown: '#994700',
    brownSoft: '#FCE8D5',
    slate: '#64748B',
    bg: '#FFF8F2',
    white: '#FFFFFF',
};

type GenderFilter = 'All' | 'M' | 'F';
type CategoryFilter = 'All' | 'GEN' | 'OBC' | 'SC' | 'ST';

type VotersFilterProps = {
    visible: boolean;
    genderFilter: GenderFilter;
    categoryFilter: CategoryFilter;
    minAge: string;
    maxAge: string;
    onClose: () => void;
    onGenderChange: (value: GenderFilter) => void;
    onCategoryChange: (value: CategoryFilter) => void;
    onMinAgeChange: (value: string) => void;
    onMaxAgeChange: (value: string) => void;
    onClearFilters: () => void;
};

const GENDER_FILTERS: GenderFilter[] = ['All', 'M', 'F'];
const CATEGORY_FILTERS: CategoryFilter[] = ['All', 'GEN', 'OBC', 'SC', 'ST'];

export const VotersFilter = ({
    visible,
    genderFilter,
    categoryFilter,
    minAge,
    maxAge,
    onClose,
    onGenderChange,
    onCategoryChange,
    onMinAgeChange,
    onMaxAgeChange,
    onClearFilters,
}: VotersFilterProps) => {
    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            navigationBarTranslucent
            statusBarTranslucent
            onRequestClose={onClose}
        >
            <View style={styles.modalRoot}>
                <Pressable
                    style={styles.modalBackdrop}
                    onPress={onClose}
                />

                <View style={styles.bottomSheet}>
                    <View style={styles.sheetHandle} />

                    <View style={styles.sheetHeader}>
                        <Text style={styles.sheetTitle}>
                            Filters
                        </Text>

                        <Pressable onPress={onClearFilters}>
                            <Text style={styles.clearText}>
                                Clear all
                            </Text>
                        </Pressable>
                    </View>

                    <FilterGroup title="Gender">
                        {GENDER_FILTERS.map(item => (
                            <FilterChip
                                key={item}
                                label={item}
                                active={genderFilter === item}
                                onPress={() => onGenderChange(item)}
                            />
                        ))}
                    </FilterGroup>

                    <FilterGroup title="Category">
                        {CATEGORY_FILTERS.map(item => (
                            <FilterChip
                                key={item}
                                label={item}
                                active={categoryFilter === item}
                                onPress={() => onCategoryChange(item)}
                            />
                        ))}
                    </FilterGroup>

                    <View style={styles.filterGroup}>
                        <Text style={styles.filterGroupTitle}>
                            Age Range
                        </Text>

                        <View style={styles.ageInputRow}>
                            <View style={styles.ageInputBox}>
                                <Text style={styles.ageInputLabel}>
                                    Min Age
                                </Text>

                                <TextInput
                                    value={minAge}
                                    onChangeText={onMinAgeChange}
                                    placeholder="18"
                                    placeholderTextColor={COLORS.slate}
                                    keyboardType="number-pad"
                                    style={styles.ageInput}
                                />
                            </View>

                            <View style={styles.ageInputBox}>
                                <Text style={styles.ageInputLabel}>
                                    Max Age
                                </Text>

                                <TextInput
                                    value={maxAge}
                                    onChangeText={onMaxAgeChange}
                                    placeholder="100"
                                    placeholderTextColor={COLORS.slate}
                                    keyboardType="number-pad"
                                    style={styles.ageInput}
                                />
                            </View>
                        </View>
                    </View>

                    <Pressable
                        style={styles.applyButton}
                        onPress={onClose}
                    >
                        <Text style={styles.applyButtonText}>
                            Apply Filters
                        </Text>
                    </Pressable>
                </View>
            </View>
        </Modal>
    );
}

type FilterGroupProps = {
    title: string;
    children: ReactNode;
};

function FilterGroup({
    title,
    children,
}: FilterGroupProps) {
    return (
        <View style={styles.filterGroup}>
            <Text style={styles.filterGroupTitle}>
                {title}
            </Text>

            <View style={styles.filterChipWrap}>
                {children}
            </View>
        </View>
    );
}

type FilterChipProps = {
    label: string;
    active: boolean;
    onPress: () => void;
};

function FilterChip({
    label,
    active,
    onPress,
}: FilterChipProps) {
    return (
        <Pressable
            style={[
                styles.filterChip,
                active && styles.filterChipActive,
            ]}
            onPress={onPress}
        >
            <Text
                style={[
                    styles.filterChipText,
                    active && styles.filterChipTextActive,
                ]}
            >
                {label}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    modalRoot: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    modalBackdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(13,27,42,0.35)',
    },
    bottomSheet: {
        padding: 18,
        paddingBottom: 28,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        backgroundColor: COLORS.white,
    },
    sheetHandle: {
        alignSelf: 'center',
        width: 42,
        height: 5,
        borderRadius: 999,
        backgroundColor: 'rgba(100,116,139,0.3)',
    },
    sheetHeader: {
        marginTop: 18,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    sheetTitle: {
        color: COLORS.navy,
        fontSize: 22,
        fontWeight: '900',
        letterSpacing: -0.5,
    },
    clearText: {
        color: COLORS.brown,
        fontSize: 13,
        fontWeight: '900',
    },
    filterGroup: {
        marginTop: 16,
    },
    filterGroupTitle: {
        marginBottom: 8,
        color: COLORS.navy,
        fontSize: 13,
        fontWeight: '900',
    },
    filterChipWrap: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    filterChip: {
        minHeight: 34,
        paddingHorizontal: 13,
        borderRadius: 999,
        backgroundColor: COLORS.bg,
        borderWidth: 1,
        borderColor: 'rgba(153,71,0,0.12)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    filterChipActive: {
        backgroundColor: COLORS.brownSoft,
        borderColor: 'rgba(153,71,0,0.24)',
    },
    filterChipText: {
        color: COLORS.slate,
        fontSize: 12,
        fontWeight: '900',
    },
    filterChipTextActive: {
        color: COLORS.brown,
    },
    ageInputRow: {
        flexDirection: 'row',
        gap: 12,
    },
    ageInputBox: {
        flex: 1,
        minHeight: 64,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 16,
        backgroundColor: COLORS.bg,
        borderWidth: 1,
        borderColor: 'rgba(153,71,0,0.12)',
    },
    ageInputLabel: {
        color: COLORS.slate,
        fontSize: 11,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    ageInput: {
        marginTop: 4,
        color: COLORS.navy,
        fontSize: 16,
        fontWeight: '900',
        paddingVertical: 0,
    },
    applyButton: {
        marginTop: 22,
        height: 46,
        borderRadius: 999,
        backgroundColor: COLORS.brown,
        alignItems: 'center',
        justifyContent: 'center',
    },
    applyButtonText: {
        color: COLORS.white,
        fontSize: 13,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
});
