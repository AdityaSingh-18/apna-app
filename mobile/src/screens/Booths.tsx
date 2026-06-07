import { useMemo, useState, type ReactNode } from 'react';
import {
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    Filter,
    Info,
    MapPin,
    Search,
    X,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react-native';
import { AppHeader } from '@/components/shared/AppHeader';
import { BottomNav, type BottomTabKey } from '@/components/shared/BottomNav';
import { BoothStats } from '@/components/booths/BoothStats';
import {
    BoothCards,
    type Booth,
    type BoothPerformance,
    type BoothStatus,
} from '@/components/booths/BoothCards';

const COLORS = {
    navy: '#0D1B2A',
    brown: '#994700',
    brownSoft: '#FCE8D5',
    emerald: '#10B981',
    slate: '#64748B',
    border: '#E2E8F0',
    bg: '#FFF8F2',
    white: '#FFFFFF',
};

const PAGE_SIZE = 20;
const MIN_TURNOUT = 0;
const MAX_TURNOUT = 100;

type PerformanceFilter = 'All' | BoothPerformance;
type StatusFilter = 'All' | BoothStatus;

type BoothsProps = {
    activeTab: BottomTabKey;
    onTabPress: (tab: BottomTabKey) => void;
};

const BOOTH_STATS = {
    totalBooths: 315,
    coveredBooths: 294,
    criticalBooths: 18,
    averageTurnout: 72,
};

const BOOTHS: Booth[] = [
    {
        id: 1,
        boothNumber: '101',
        location: 'Govt. Senior Secondary School, Sheo - Room 1',
        turnout: 620,
        totalVoters: 845,
        performance: 'Strong',
        status: 'Active',
    },
    {
        id: 2,
        boothNumber: '102',
        location: 'Govt. Senior Secondary School, Sheo - Room 2',
        turnout: 540,
        totalVoters: 792,
        performance: 'Moderate',
        status: 'Active',
    },
    {
        id: 3,
        boothNumber: '103',
        location: 'Gram Panchayat Bhawan, Fatehgarh',
        turnout: 810,
        totalVoters: 1102,
        performance: 'Weak',
        status: 'Critical',
    },
    {
        id: 4,
        boothNumber: '104',
        location: 'Primary School, Jhinjhinyali',
        turnout: 390,
        totalVoters: 450,
        performance: 'Strong',
        status: 'Active',
    },
    {
        id: 5,
        boothNumber: '105',
        location: 'Community Hall, Devikot',
        turnout: 400,
        totalVoters: 920,
        performance: 'Unknown',
        status: 'Watch',
    },
    {
        id: 6,
        boothNumber: '106',
        location: 'Govt. School, Bhiyad',
        turnout: 510,
        totalVoters: 760,
        performance: 'Moderate',
        status: 'Watch',
    },
    {
        id: 7,
        boothNumber: '107',
        location: 'Anganwadi Center, Khara',
        turnout: 305,
        totalVoters: 640,
        performance: 'Weak',
        status: 'Critical',
    },
    {
        id: 8,
        boothNumber: '108',
        location: 'Govt. Upper Primary School, Sheo',
        turnout: 690,
        totalVoters: 870,
        performance: 'Strong',
        status: 'Active',
    },
    {
        id: 9,
        boothNumber: '109',
        location: 'Panchayat Samiti Office, Harsani',
        turnout: 455,
        totalVoters: 700,
        performance: 'Moderate',
        status: 'Active',
    },
    {
        id: 10,
        boothNumber: '110',
        location: 'Govt. School, Ramsar',
        turnout: 212,
        totalVoters: 610,
        performance: 'Weak',
        status: 'Pending',
    },
    {
        id: 11,
        boothNumber: '111',
        location: 'Public Library, Shiv',
        turnout: 720,
        totalVoters: 930,
        performance: 'Strong',
        status: 'Active',
    },
    {
        id: 12,
        boothNumber: '112',
        location: 'Senior Secondary School, Gunga',
        turnout: 380,
        totalVoters: 800,
        performance: 'Unknown',
        status: 'Pending',
    },
];

const PERFORMANCE_FILTERS: PerformanceFilter[] = [
    'All',
    'Strong',
    'Moderate',
    'Weak',
    'Unknown',
];

const STATUS_FILTERS: StatusFilter[] = [
    'All',
    'Active',
    'Critical',
    'Watch',
    'Pending',
];

function getTurnoutPercentage(booth: Booth) {
    if (booth.totalVoters <= 0) {
        return 0;
    }
    return Math.round((booth.turnout / booth.totalVoters) * 100);
}

function sanitizeTurnoutInput(value: string) {
    const numericValue = value.replace(/[^0-9]/g, '');
    if (!numericValue) {
        return '';
    }
    const percentage = Math.min(
        Math.max(Number(numericValue), MIN_TURNOUT),
        MAX_TURNOUT
    );
    return String(percentage);
}

function matchesTurnoutRange(
    turnout: number,
    minTurnout: string,
    maxTurnout: string
) {
    const min = minTurnout ? Number(minTurnout) : MIN_TURNOUT;
    const max = maxTurnout ? Number(maxTurnout) : MAX_TURNOUT;
    const lower = Math.min(min, max);
    const upper = Math.max(min, max);
    return turnout >= lower && turnout <= upper;
}

export const Booths = ({ activeTab, onTabPress }: BoothsProps) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [performanceFilter, setPerformanceFilter] = useState<PerformanceFilter>('All');
    const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
    const [minTurnout, setMinTurnout] = useState('');
    const [maxTurnout, setMaxTurnout] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [showFilterModal, setShowFilterModal] = useState(false);

    const filteredBooths = useMemo(() => {
        const normalizedSearch = searchQuery.trim().toLowerCase();
        return BOOTHS.filter(booth => {
            const turnoutPercentage = getTurnoutPercentage(booth);
            const matchesSearch =
                !normalizedSearch ||
                booth.boothNumber.toLowerCase().includes(normalizedSearch) ||
                booth.location.toLowerCase().includes(normalizedSearch);
            const matchesPerformance =
                performanceFilter === 'All' || booth.performance === performanceFilter;
            const matchesStatus =
                statusFilter === 'All' || booth.status === statusFilter;
            const matchesTurnout = matchesTurnoutRange(
                turnoutPercentage,
                minTurnout,
                maxTurnout
            );
            return matchesSearch && matchesPerformance && matchesStatus && matchesTurnout;
        });
    }, [maxTurnout, minTurnout, performanceFilter, searchQuery, statusFilter]);

    const totalPages = Math.max(1, Math.ceil(filteredBooths.length / PAGE_SIZE));

    const paginatedBooths = useMemo(() => {
        const startIndex = (currentPage - 1) * PAGE_SIZE;
        const endIndex = startIndex + PAGE_SIZE;
        return filteredBooths.slice(startIndex, endIndex);
    }, [currentPage, filteredBooths]);

    const hasPerformanceFilter = performanceFilter !== 'All';
    const hasStatusFilter = statusFilter !== 'All';
    const hasTurnoutFilter = Boolean(minTurnout || maxTurnout);
    const hasAppliedFilters = hasPerformanceFilter || hasStatusFilter || hasTurnoutFilter;

    function resetPage() {
        setCurrentPage(1);
    }

    function handleSearch(value: string) {
        setSearchQuery(value);
        resetPage();
    }

    function handlePerformanceFilter(value: PerformanceFilter) {
        setPerformanceFilter(value);
        resetPage();
    }

    function handleStatusFilter(value: StatusFilter) {
        setStatusFilter(value);
        resetPage();
    }

    function handleMinTurnout(value: string) {
        setMinTurnout(sanitizeTurnoutInput(value));
        resetPage();
    }

    function handleMaxTurnout(value: string) {
        setMaxTurnout(sanitizeTurnoutInput(value));
        resetPage();
    }

    function clearTurnoutFilter() {
        setMinTurnout('');
        setMaxTurnout('');
        resetPage();
    }

    function clearAllFilters() {
        setPerformanceFilter('All');
        setStatusFilter('All');
        setMinTurnout('');
        setMaxTurnout('');
        resetPage();
    }

    function goToPreviousPage() {
        setCurrentPage(page => Math.max(1, page - 1));
    }

    function goToNextPage() {
        setCurrentPage(page => Math.min(totalPages, page + 1));
    }

    return (
        <SafeAreaView style={styles.root}>
            <AppHeader />
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                <View style={styles.headerTitleRow}>
                    <View style={styles.headerIcon}>
                        <MapPin size={28} color={COLORS.brown} strokeWidth={2} />
                    </View>
                    <View style={styles.headerTextBlock}>
                        <Text style={styles.title}>Booth Management</Text>
                        <Text style={styles.subtitle}>
                            Real-time tracking of polling booths and voter turnout
                        </Text>
                    </View>
                </View>

                <BoothStats stats={BOOTH_STATS} />
                <BadgeGuide />

                <View>
                    <View style={styles.listHeader}>
                        <Text style={styles.listTitle}>Booth Records</Text>
                    </View>
                    <View style={styles.searchBox}>
                        <Search size={18} color={COLORS.slate} strokeWidth={2.5} />
                        <TextInput
                            value={searchQuery}
                            onChangeText={handleSearch}
                            placeholder="Search booth number or location"
                            placeholderTextColor={COLORS.slate}
                            style={styles.searchInput}
                        />
                    </View>
                    <View style={styles.listHeader}>
                        <Pressable
                            style={styles.filterButton}
                            onPress={() => setShowFilterModal(true)}
                        >
                            <Filter size={14} color={COLORS.brown} strokeWidth={2.6} />
                            <Text style={styles.filterButtonText}>Filter</Text>
                        </Pressable>
                        <View style={styles.countBadge}>
                            <Text style={styles.countText}>{filteredBooths.length} Booths</Text>
                        </View>
                    </View>
                </View>
                {hasAppliedFilters ? (
                    <View style={styles.appliedFilters}>
                        {hasPerformanceFilter ? (
                            <AppliedFilterChip
                                label={`Performance: ${performanceFilter}`}
                                onRemove={() => handlePerformanceFilter('All')}
                            />
                        ) : null}
                        {hasStatusFilter ? (
                            <AppliedFilterChip
                                label={`Status: ${statusFilter}`}
                                onRemove={() => handleStatusFilter('All')}
                            />
                        ) : null}
                        {hasTurnoutFilter ? (
                            <AppliedFilterChip
                                label={`Turnout: ${minTurnout || MIN_TURNOUT}% - ${maxTurnout || MAX_TURNOUT}%`}
                                onRemove={clearTurnoutFilter}
                            />
                        ) : null}
                    </View>
                ) : null}

                <View style={styles.pageInfoRow}>
                    <Text style={styles.pageText}>
                        Page {currentPage} of {totalPages}
                    </Text>

                    <View style={styles.miniPagination}>
                        <Pressable
                            style={[
                                styles.miniPageButton,
                                currentPage === 1 && styles.miniPageButtonDisabled,
                            ]}
                            disabled={currentPage === 1}
                            onPress={goToPreviousPage}
                        >
                            <ChevronLeft
                                size={16}
                                color={currentPage === 1 ? COLORS.slate : COLORS.brown}
                                strokeWidth={2.8}
                            />
                        </Pressable>

                        <View style={styles.miniPageIndicator}>
                            <Text style={styles.miniPageIndicatorText}>
                                {currentPage}
                            </Text>
                        </View>

                        <Pressable
                            style={[
                                styles.miniPageButton,
                                currentPage === totalPages && styles.miniPageButtonDisabled,
                            ]}
                            disabled={currentPage === totalPages}
                            onPress={goToNextPage}
                        >
                            <ChevronRight
                                size={16}
                                color={currentPage === totalPages ? COLORS.slate : COLORS.brown}
                                strokeWidth={2.8}
                            />
                        </Pressable>
                    </View>
                </View>

                <BoothCards booths={paginatedBooths} />

                <View style={styles.pagination}>
                    <Pressable
                        style={[
                            styles.pageButton,
                            currentPage === 1 && styles.pageButtonDisabled,
                        ]}
                        disabled={currentPage === 1}
                        onPress={goToPreviousPage}
                    >
                        <ChevronLeft
                            size={18}
                            color={currentPage === 1 ? COLORS.slate : COLORS.brown}
                            strokeWidth={2.6}
                        />
                        <Text
                            style={[
                                styles.pageButtonText,
                                currentPage === 1 && styles.pageButtonTextDisabled,
                            ]}
                        >
                            Prev
                        </Text>
                    </Pressable>
                    <View style={styles.pageIndicator}>
                        <Text style={styles.pageIndicatorText}>{currentPage}</Text>
                    </View>
                    <Pressable
                        style={[
                            styles.pageButton,
                            currentPage === totalPages && styles.pageButtonDisabled,
                        ]}
                        disabled={currentPage === totalPages}
                        onPress={goToNextPage}
                    >
                        <Text
                            style={[
                                styles.pageButtonText,
                                currentPage === totalPages && styles.pageButtonTextDisabled,
                            ]}
                        >
                            Next
                        </Text>
                        <ChevronRight
                            size={18}
                            color={currentPage === totalPages ? COLORS.slate : COLORS.brown}
                            strokeWidth={2.6}
                        />
                    </Pressable>
                </View>
            </ScrollView>

            <BoothFilterBottomSheet
                visible={showFilterModal}
                performanceFilter={performanceFilter}
                statusFilter={statusFilter}
                minTurnout={minTurnout}
                maxTurnout={maxTurnout}
                onClose={() => setShowFilterModal(false)}
                onPerformanceChange={handlePerformanceFilter}
                onStatusChange={handleStatusFilter}
                onMinTurnoutChange={handleMinTurnout}
                onMaxTurnoutChange={handleMaxTurnout}
                onClearFilters={clearAllFilters}
            />
            <BottomNav activeTab={activeTab} onTabPress={onTabPress} />
        </SafeAreaView>
    );
}

function BadgeGuide() {
    return (
        <View style={styles.guideCard}>
            <View style={styles.guideTitleRow}>
                <Info size={17} color={COLORS.brown} strokeWidth={2.6} />
                <Text style={styles.guideTitle}>Badge Guide</Text>
            </View>
            <Text style={styles.guideText}>
                Performance shows political strength in that booth. Status shows
                operational urgency or monitoring level.
            </Text>
        </View>
    );
}

type BoothFilterBottomSheetProps = {
    visible: boolean;
    performanceFilter: PerformanceFilter;
    statusFilter: StatusFilter;
    minTurnout: string;
    maxTurnout: string;
    onClose: () => void;
    onPerformanceChange: (value: PerformanceFilter) => void;
    onStatusChange: (value: StatusFilter) => void;
    onMinTurnoutChange: (value: string) => void;
    onMaxTurnoutChange: (value: string) => void;
    onClearFilters: () => void;
};

function BoothFilterBottomSheet({
    visible,
    performanceFilter,
    statusFilter,
    minTurnout,
    maxTurnout,
    onClose,
    onPerformanceChange,
    onStatusChange,
    onMinTurnoutChange,
    onMaxTurnoutChange,
    onClearFilters,
}: BoothFilterBottomSheetProps) {
    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            navigationBarTranslucent
            onRequestClose={onClose}
        >
            <View style={styles.modalRoot}>
                <Pressable style={styles.modalBackdrop} onPress={onClose} />
                <View style={styles.bottomSheet}>
                    <View style={styles.sheetHandle} />
                    <View style={styles.sheetHeader}>
                        <Text style={styles.sheetTitle}>Booth Filters</Text>
                        <Pressable onPress={onClearFilters}>
                            <Text style={styles.clearText}>Clear all</Text>
                        </Pressable>
                    </View>
                    <FilterGroup title="Performance">
                        {PERFORMANCE_FILTERS.map(item => (
                            <FilterChip
                                key={item}
                                label={item}
                                active={performanceFilter === item}
                                onPress={() => onPerformanceChange(item)}
                            />
                        ))}
                    </FilterGroup>
                    <FilterGroup title="Status">
                        {STATUS_FILTERS.map(item => (
                            <FilterChip
                                key={item}
                                label={item}
                                active={statusFilter === item}
                                onPress={() => onStatusChange(item)}
                            />
                        ))}
                    </FilterGroup>
                    <View style={styles.filterGroup}>
                        <Text style={styles.filterGroupTitle}>Turnout Range</Text>
                        <View style={styles.turnoutInputRow}>
                            <View style={styles.turnoutInputBox}>
                                <Text style={styles.turnoutInputLabel}>Min %</Text>
                                <TextInput
                                    value={minTurnout}
                                    onChangeText={onMinTurnoutChange}
                                    placeholder="0"
                                    placeholderTextColor={COLORS.slate}
                                    keyboardType="number-pad"
                                    style={styles.turnoutInput}
                                />
                            </View>
                            <View style={styles.turnoutInputBox}>
                                <Text style={styles.turnoutInputLabel}>Max %</Text>
                                <TextInput
                                    value={maxTurnout}
                                    onChangeText={onMaxTurnoutChange}
                                    placeholder="100"
                                    placeholderTextColor={COLORS.slate}
                                    keyboardType="number-pad"
                                    style={styles.turnoutInput}
                                />
                            </View>
                        </View>
                    </View>
                    <Pressable style={styles.applyButton} onPress={onClose}>
                        <Text style={styles.applyButtonText}>Apply Filters</Text>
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

function FilterGroup({ title, children }: FilterGroupProps) {
    return (
        <View style={styles.filterGroup}>
            <Text style={styles.filterGroupTitle}>{title}</Text>
            <View style={styles.filterChipWrap}>{children}</View>
        </View>
    );
}

type FilterChipProps = {
    label: string;
    active: boolean;
    onPress: () => void;
};

function FilterChip({ label, active, onPress }: FilterChipProps) {
    return (
        <Pressable
            style={[styles.filterChip, active && styles.filterChipActive]}
            onPress={onPress}
        >
            <Text style={[styles.filterChipText, active && styles.filterChipTextActive]}>
                {label}
            </Text>
        </Pressable>
    );
}

type AppliedFilterChipProps = {
    label: string;
    onRemove: () => void;
};

function AppliedFilterChip({ label, onRemove }: AppliedFilterChipProps) {
    return (
        <View style={styles.appliedChip}>
            <Text style={styles.appliedChipText}>{label}</Text>
            <Pressable style={styles.appliedChipClose} onPress={onRemove}>
                <X size={13} color={COLORS.brown} strokeWidth={3} />
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: COLORS.bg,
    },
    scrollContent: {
        paddingHorizontal: 12,
        paddingTop: 16,
        paddingBottom: 100,
    },
    headerTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    headerIcon: {
        width: 50,
        height: 50,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.brownSoft,
    },
    headerTextBlock: {
        flex: 1,
    },
    title: {
        color: COLORS.navy,
        fontSize: 24,
        fontWeight: '900',
        letterSpacing: -0.5,
    },
    subtitle: {
        marginTop: 3,
        color: '#574237',
        fontSize: 12,
        fontWeight: '700',
        lineHeight: 18,
    },
    guideCard: {
        marginTop: 18,
        padding: 16,
        borderRadius: 24,
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: 'rgba(226,232,240,0.95)',
    },
    guideTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    guideTitle: {
        color: COLORS.navy,
        fontSize: 15,
        fontWeight: '900',
    },
    guideText: {
        marginTop: 8,
        color: '#574237',
        fontSize: 13,
        fontWeight: '700',
        lineHeight: 19,
    },
    searchBox: {
        height: 48,
        paddingHorizontal: 12,
        borderRadius: 20,
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: 'rgb(240,240,240)',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        shadowColor: COLORS.navy,
        shadowOpacity: 0.07,
        shadowRadius: 16,
        shadowOffset: {
            width: 0,
            height: 6,
        },
        elevation: 3,
    },
    searchInput: {
        flex: 1,
        color: COLORS.navy,
        fontSize: 14,
        fontWeight: '600',
        paddingVertical: 0,
    },
    filterButton: {
        height: 32,
        paddingHorizontal: 12,
        borderRadius: 16,
        backgroundColor: COLORS.brownSoft,
        borderWidth: 1,
        borderColor: 'rgba(153,71,0,0.16)',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    filterButtonText: {
        color: COLORS.brown,
        fontSize: 14,
        fontWeight: '900',
    },
    countBadge: {
        height: 32,
        paddingHorizontal: 12,
        borderRadius: 16,
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: 'rgba(153,71,0,0.12)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    countText: {
        color: COLORS.brown,
        fontSize: 13,
        fontWeight: '900',
    },
    appliedFilters: {
        marginTop: 2,
        paddingHorizontal: 8,
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    appliedChip: {
        minHeight: 32,
        paddingLeft: 12,
        paddingRight: 6,
        borderRadius: 999,
        backgroundColor: COLORS.brownSoft,
        borderWidth: 1,
        borderColor: 'rgba(153,71,0,0.16)',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    appliedChipText: {
        color: COLORS.brown,
        fontSize: 11,
        fontWeight: '900',
    },
    appliedChipClose: {
        width: 22,
        height: 22,
        borderRadius: 11,
        backgroundColor: COLORS.white,
        alignItems: 'center',
        justifyContent: 'center',
    },
    listHeader: {
        marginVertical: 12,
        paddingHorizontal: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    listTitle: {
        color: COLORS.navy,
        fontSize: 24,
        fontWeight: '900',
        letterSpacing: -0.4,
    },
    pageInfoRow: {
        marginTop: 12,
        paddingHorizontal: 8,
        paddingBottom: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
    },
    pageText: {
        color: COLORS.slate,
        fontSize: 13,
        fontWeight: '900',
    },
    miniPagination: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    miniPageButton: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: COLORS.brownSoft,
        borderWidth: 1,
        borderColor: 'rgba(153,71,0,0.16)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    miniPageButtonDisabled: {
        opacity: 0.45,
    },
    miniPageIndicator: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: COLORS.brown,
        alignItems: 'center',
        justifyContent: 'center',
    },
    miniPageIndicatorText: {
        color: COLORS.white,
        fontSize: 12,
        fontWeight: '900',
    },
    pagination: {
        marginTop: 18,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
    },
    pageButton: {
        height: 36,
        paddingHorizontal: 14,
        borderRadius: 999,
        backgroundColor: COLORS.brownSoft,
        borderWidth: 1,
        borderColor: 'rgba(153,71,0,0.16)',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    pageButtonDisabled: {
        opacity: 0.45,
    },
    pageButtonText: {
        color: COLORS.brown,
        fontSize: 13,
        fontWeight: '900',
    },
    pageButtonTextDisabled: {
        color: COLORS.slate,
    },
    pageIndicator: {
        width: 36,
        height: 36,
        borderRadius: 20,
        backgroundColor: COLORS.brown,
        alignItems: 'center',
        justifyContent: 'center',
    },
    pageIndicatorText: {
        color: COLORS.white,
        fontSize: 14,
        fontWeight: '900',
    },
    modalRoot: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    modalBackdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(13,27,42,0.35)',
    },
    bottomSheet: {
        paddingTop: 12,
        paddingBottom: 16,
        paddingHorizontal: 20,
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
    turnoutInputRow: {
        flexDirection: 'row',
        gap: 12,
    },
    turnoutInputBox: {
        flex: 1,
        minHeight: 64,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 16,
        backgroundColor: COLORS.bg,
        borderWidth: 1,
        borderColor: 'rgba(153,71,0,0.12)',
    },
    turnoutInputLabel: {
        color: COLORS.slate,
        fontSize: 11,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    turnoutInput: {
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
