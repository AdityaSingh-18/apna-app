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
    ChevronLeft,
    ChevronRight,
    Filter,
    Search,
    UsersRound,
    X,
} from 'lucide-react-native';
import { AppHeader } from '@/components/shared/AppHeader';
import { BottomNav, type BottomTabKey } from '@/components/shared/BottomNav';

const COLORS = {
    navy: '#0D1B2A',
    brown: '#994700',
    brownSoft: '#FCE8D5',
    slate: '#64748B',
    border: '#E2E8F0',
    bg: '#FFF8F2',
    headerBg: '#F5F6FB',
    white: '#FFFFFF',
};

const PAGE_SIZE = 10;
const TABLE_WIDTH = 720;
const MIN_ALLOWED_AGE = 18;
const MAX_ALLOWED_AGE = 100;

type GenderFilter = 'All' | 'M' | 'F';
type CategoryFilter = 'All' | 'General' | 'OBC' | 'SC' | 'ST' | 'Gen';

type Voter = {
    id: number;
    name: string;
    age: number;
    gender: 'M' | 'F';
    contact: string;
    address: string;
    category: 'General' | 'OBC' | 'SC' | 'ST' | 'Gen';
};

type VotersProps = {
    activeTab:  BottomTabKey;
    onTabPress: (tab: BottomTabKey) => void;
};

const VOTERS: Voter[] = [
    { id: 1,  name: 'Karan Shah',       age: 38, gender: 'M', contact: '+91 94567 89012', address: 'Whitefield',        category: 'Gen'     },
    { id: 2,  name: 'Neha Gupta',       age: 47, gender: 'F', contact: '+91 92345 67890', address: 'BTM Layout',        category: 'General' },
    { id: 3,  name: 'Ananya Kumar',     age: 28, gender: 'F', contact: '+91 98765 43210', address: 'Jayanagar, Blr',    category: 'Gen'     },
    { id: 4,  name: 'Rahul Sharma',     age: 45, gender: 'M', contact: '+91 87654 32109', address: 'Basavanagudi, Blr', category: 'OBC'     },
    { id: 5,  name: 'Meera Desai',      age: 62, gender: 'F', contact: '+91 76543 21098', address: 'JP Nagar, Blr',     category: 'Gen'     },
    { id: 6,  name: 'Vikram Naik',      age: 34, gender: 'M', contact: '+91 65432 10987', address: 'Banashankari, Blr', category: 'SC'      },
    { id: 7,  name: 'Priya Singh',      age: 29, gender: 'F', contact: '+91 98765 43211', address: 'Koramangala',       category: 'OBC'     },
    { id: 8,  name: 'Arjun Rao',        age: 41, gender: 'M', contact: '+91 99887 76655', address: 'Jayanagar',         category: 'SC'      },
    { id: 9,  name: 'Divya Reddy',      age: 31, gender: 'F', contact: '+91 98123 45678', address: 'HSR Layout',        category: 'OBC'     },
    { id: 10, name: 'Amit Patel',       age: 52, gender: 'M', contact: '+91 91234 56789', address: 'Indiranagar',       category: 'General' },
    { id: 11, name: 'Sunita Verma',     age: 58, gender: 'F', contact: '+91 93456 78120', address: 'Malleshwaram',      category: 'ST'      },
    { id: 12, name: 'Rohit Jain',       age: 24, gender: 'M', contact: '+91 95678 12340', address: 'Hebbal',            category: 'General' },
    { id: 13, name: 'Pooja Yadav',      age: 33, gender: 'F', contact: '+91 96789 23451', address: 'Rajajinagar',       category: 'OBC'     },
    { id: 14, name: 'Manoj Meena',      age: 39, gender: 'M', contact: '+91 97890 34562', address: 'Vijayanagar',       category: 'ST'      },
    { id: 15, name: 'Sakshi Nair',      age: 22, gender: 'F', contact: '+91 98901 45673', address: 'Electronic City',   category: 'General' },
    { id: 16, name: 'Ramesh Gowda',     age: 55, gender: 'M', contact: '+91 99012 56784', address: 'Yelahanka',         category: 'OBC'     },
    { id: 17, name: 'Kavita Joshi',     age: 44, gender: 'F', contact: '+91 90123 67895', address: 'Marathahalli',      category: 'Gen'     },
    { id: 18, name: 'Nitin Singh',      age: 27, gender: 'M', contact: '+91 91234 78906', address: 'Bellandur',         category: 'SC'      },
    { id: 19, name: 'Farhan Ali',       age: 36, gender: 'M', contact: '+91 92345 89017', address: 'Shivajinagar',      category: 'General' },
    { id: 20, name: 'Lakshmi Iyer',     age: 61, gender: 'F', contact: '+91 93456 90128', address: 'Malleswaram',       category: 'Gen'     },
    { id: 21, name: 'Gaurav Choudhary', age: 48, gender: 'M', contact: '+91 94567 01239', address: 'KR Puram',          category: 'OBC'     },
    { id: 22, name: 'Tanya Kapoor',     age: 25, gender: 'F', contact: '+91 95678 12350', address: 'MG Road',           category: 'General' },
    { id: 23, name: 'Mahesh Kumar',     age: 67, gender: 'M', contact: '+91 96789 23461', address: 'Kengeri',           category: 'SC'      },
    { id: 24, name: 'Asha Devi',        age: 43, gender: 'F', contact: '+91 97890 34572', address: 'Nagarbhavi',        category: 'ST'      },
    { id: 25, name: 'Deepak Soni',      age: 30, gender: 'M', contact: '+91 98901 45683', address: 'RT Nagar',          category: 'Gen'     },
];

const GENDER_FILTERS: GenderFilter[] = ['All', 'M', 'F'];
const CATEGORY_FILTERS: CategoryFilter[] = ['All', 'General', 'Gen', 'OBC', 'SC', 'ST'];

function sanitizeAgeInput(value: string) {
    const numericValue = value.replace(/[^0-9]/g, '');
    if (!numericValue) return '';
    const age = Math.min(Math.max(Number(numericValue), MIN_ALLOWED_AGE), MAX_ALLOWED_AGE);
    return String(age);
}

function matchesAgeRange(age: number, minAge: string, maxAge: string) {
    const min = minAge ? Number(minAge) : MIN_ALLOWED_AGE;
    const max = maxAge ? Number(maxAge) : MAX_ALLOWED_AGE;
    return age >= min && age <= max;
}

export function Voters({ activeTab, onTabPress }: VotersProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [genderFilter, setGenderFilter] = useState<GenderFilter>('All');
    const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('All');
    const [minAge, setMinAge] = useState('');
    const [maxAge, setMaxAge] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [showFilterModal, setShowFilterModal] = useState(false);

    const filteredVoters = useMemo(() => {
        const normalizedSearch = searchQuery.trim().toLowerCase();
        return VOTERS.filter(voter => {
            const matchesSearch =
                !normalizedSearch ||
                voter.name.toLowerCase().includes(normalizedSearch)    ||
                voter.contact.toLowerCase().includes(normalizedSearch) ||
                voter.address.toLowerCase().includes(normalizedSearch);
            const matchesGender   = genderFilter === 'All'   || voter.gender === genderFilter;
            const matchesCategory = categoryFilter === 'All' || voter.category === categoryFilter;
            const matchesAge      = matchesAgeRange(voter.age, minAge, maxAge);
            return matchesSearch && matchesGender && matchesCategory && matchesAge;
        });
    }, [categoryFilter, genderFilter, maxAge, minAge, searchQuery]);

    const totalPages = Math.max(1, Math.ceil(filteredVoters.length / PAGE_SIZE));

    const paginatedVoters = useMemo(() => {
        const startIndex = (currentPage - 1) * PAGE_SIZE;
        return filteredVoters.slice(startIndex, startIndex + PAGE_SIZE);
    }, [currentPage, filteredVoters]);

    const hasGenderFilter = genderFilter !== 'All';
    const hasCategoryFilter = categoryFilter !== 'All';
    const hasAgeFilter = Boolean(minAge || maxAge);
    const hasAppliedFilters = hasGenderFilter || hasCategoryFilter || hasAgeFilter;

    function resetPage() { 
        setCurrentPage(1); 
    }

    function handleSearch(value: string) { 
        setSearchQuery(value);
        resetPage();
    }

    function handleGenderFilter(value: GenderFilter) {
        setGenderFilter(value);
        resetPage();
    }

    function handleCategoryFilter(value: CategoryFilter) { 
        setCategoryFilter(value);
        resetPage();
    }
    
    function handleMinAge(value: string) { 
        setMinAge(sanitizeAgeInput(value));
        resetPage();
    }

    function handleMaxAge(value: string) { 
        setMaxAge(sanitizeAgeInput(value)); 
        resetPage(); 
    }

    function clearAgeFilter() {
        setMinAge('');
        setMaxAge('');
        resetPage();
    }

    function clearAllFilters() {
        setGenderFilter('All');
        setCategoryFilter('All');
        setMinAge('');
        setMaxAge('');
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
                <View style={styles.titleRow}>
                    <View style={styles.titleIcon}>
                        <UsersRound size={20} color={COLORS.brown} strokeWidth={2.6} />
                    </View>
                    <View style={styles.titleContent}>
                        <Text style={styles.title}>Voters Database</Text>
                        <Text style={styles.subtitle}>Search and filter voter records</Text>
                    </View>
                </View>

                <View style={styles.searchCard}>
                    <View style={styles.searchBox}>
                        <Search size={18} color={COLORS.slate} strokeWidth={2.5} />
                        <TextInput
                            value={searchQuery}
                            onChangeText={handleSearch}
                            placeholder="Search by name, contact or address"
                            placeholderTextColor={COLORS.slate}
                            style={styles.searchInput}
                        />
                    </View>
                </View>

                <View style={styles.tableCard}>
                    <View style={styles.tableTop}>
                        <Text style={styles.tableTitle}>Voter Records</Text>
                    </View>

                    <View style={styles.tableSubRow}>
                        <Pressable
                            style={styles.filterButton}
                            onPress={() => setShowFilterModal(true)}
                        >
                            <Filter size={16} color={COLORS.brown} strokeWidth={2.6} />
                            <Text style={styles.filterButtonText}>Filter</Text>
                        </Pressable>

                        <View style={styles.countBadge}>
                            <Text style={styles.countText}>{filteredVoters.length} Records</Text>
                        </View>
                    </View>

                    {hasAppliedFilters && (
                        <View style={styles.appliedFilters}>
                            {hasGenderFilter && (
                                <AppliedFilterChip
                                    label={`Gender: ${genderFilter}`}
                                    onRemove={() => handleGenderFilter('All')}
                                />
                            )}
                            {hasCategoryFilter && (
                                <AppliedFilterChip
                                    label={`Category: ${categoryFilter}`}
                                    onRemove={() => handleCategoryFilter('All')}
                                />
                            )}
                            {hasAgeFilter && (
                                <AppliedFilterChip
                                    label={`Age: ${minAge || MIN_ALLOWED_AGE} - ${maxAge || MAX_ALLOWED_AGE}`}
                                    onRemove={clearAgeFilter}
                                />
                            )}
                        </View>
                    )}

                    <Text style={styles.tableMeta}>
                        Page {currentPage} of {totalPages}
                    </Text>

                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        <View style={styles.table}>
                            <View style={styles.tableHeader}>
                                <HeaderCell 
                                    label="Name" 
                                    width={160} 
                                />
                                
                                <HeaderCell 
                                    label="Age" 
                                    width={80} 
                                />

                                <HeaderCell 
                                    label="Gender" 
                                    width={80} 
                                />

                                <HeaderCell 
                                    label="Contact Number" 
                                    width={160} 
                                />
                                
                                <HeaderCell 
                                    label="Address" 
                                    width={160} 
                                />
                                
                                <HeaderCell 
                                    label="Category" 
                                    width={160} 
                                />
                            </View>

                            {paginatedVoters.length > 0 ? (
                                paginatedVoters.map(voter => (
                                    <View key={voter.id} style={styles.tableRow}>
                                        <BodyCell 
                                            value={voter.name} 
                                            width={160} 
                                            strong 
                                        />
                                        
                                        <BodyCell 
                                            value={String(voter.age)} 
                                            width={80}
                                        />

                                        <BodyCell 
                                            value={voter.gender} 
                                            width={80} 
                                        />
                                        
                                        <BodyCell 
                                            value={voter.contact} 
                                            width={160} 
                                        />
                                        
                                        <BodyCell 
                                            value={voter.address} 
                                            width={160} 
                                        />
                                        
                                        <BodyCell 
                                            value={voter.category} 
                                            width={160} 
                                        />
                                    </View>
                                ))
                            ) : (
                                <View style={styles.emptyRow}>
                                    <Text style={styles.emptyText}>
                                        No voters found for selected filters.
                                    </Text>
                                </View>
                            )}
                        </View>
                    </ScrollView>

                    <View style={styles.pagination}>
                        <Pressable
                            style={[styles.pageButton, currentPage === 1 && styles.pageButtonDisabled]}
                            disabled={currentPage === 1}
                            onPress={goToPreviousPage}
                        >
                            <ChevronLeft
                                size={18}
                                color={currentPage === 1 ? COLORS.slate : COLORS.brown}
                                strokeWidth={2.6}
                            />
                            <Text style={[styles.pageButtonText, currentPage === 1 && styles.pageButtonTextDisabled]}>
                                Prev
                            </Text>
                        </Pressable>

                        <View style={styles.pageIndicator}>
                            <Text style={styles.pageIndicatorText}>{currentPage}</Text>
                        </View>

                        <Pressable
                            style={[styles.pageButton, currentPage === totalPages && styles.pageButtonDisabled]}
                            disabled={currentPage === totalPages}
                            onPress={goToNextPage}
                        >
                            <Text style={[styles.pageButtonText, currentPage === totalPages && styles.pageButtonTextDisabled]}>
                                Next
                            </Text>
                            <ChevronRight
                                size={18}
                                color={currentPage === totalPages ? COLORS.slate : COLORS.brown}
                                strokeWidth={2.6}
                            />
                        </Pressable>
                    </View>
                </View>
            </ScrollView>

            <FilterBottomSheet
                visible={showFilterModal}
                genderFilter={genderFilter}
                categoryFilter={categoryFilter}
                minAge={minAge}
                maxAge={maxAge}
                onClose={() => setShowFilterModal(false)}
                onGenderChange={handleGenderFilter}
                onCategoryChange={handleCategoryFilter}
                onMinAgeChange={handleMinAge}
                onMaxAgeChange={handleMaxAge}
                onClearFilters={clearAllFilters}
            />

            <BottomNav activeTab={activeTab} onTabPress={onTabPress} />
        </SafeAreaView>
    );
}

type FilterBottomSheetProps = {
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

function FilterBottomSheet({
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
}: FilterBottomSheetProps) {
    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <View style={styles.modalRoot}>
                <Pressable style={styles.modalBackdrop} onPress={onClose} />

                <View style={styles.bottomSheet}>
                    <View style={styles.sheetHandle} />

                    <View style={styles.sheetHeader}>
                        <Text style={styles.sheetTitle}>Filters</Text>
                        <Pressable onPress={onClearFilters}>
                            <Text style={styles.clearText}>Clear all</Text>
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
                        <Text style={styles.filterGroupTitle}>Age Range</Text>
                        <View style={styles.ageInputRow}>
                            <View style={styles.ageInputBox}>
                                <Text style={styles.ageInputLabel}>Min Age</Text>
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
                                <Text style={styles.ageInputLabel}>Max Age</Text>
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

                    <Pressable style={styles.applyButton} onPress={onClose}>
                        <Text style={styles.applyButtonText}>Apply Filters</Text>
                    </Pressable>
                </View>
            </View>
        </Modal>
    );
}

type FilterGroupProps = { title: string; children: ReactNode };

function FilterGroup({ title, children }: FilterGroupProps) {
    return (
        <View style={styles.filterGroup}>
            <Text style={styles.filterGroupTitle}>{title}</Text>
            <View style={styles.filterChipWrap}>{children}</View>
        </View>
    );
}

type FilterChipProps = { label: string; active: boolean; onPress: () => void };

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

type AppliedFilterChipProps = { label: string; onRemove: () => void };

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

type CellProps = { label?: string; value?: string; width: number; strong?: boolean };

function HeaderCell({ label, width }: CellProps) {
    return <Text style={[styles.headerCell, { width }]}>{label}</Text>;
}

function BodyCell({ value, width, strong = false }: CellProps) {
    return (
        <Text
            numberOfLines={1}
            style={[styles.bodyCell, strong && styles.bodyCellStrong, { width }]}
        >
            {value}
        </Text>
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

    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    titleIcon: {
        width: 42,
        height: 42,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.brownSoft,
    },
    titleContent: {
        flex: 1,
    },
    title: {
        color: COLORS.navy,
        fontSize: 22,
        fontWeight: '900',
        letterSpacing: -0.5,
    },
    subtitle: {
        marginTop: 3,
        color: COLORS.slate,
        fontSize: 13,
        fontWeight: '700',
    },

    searchCard: {
        marginTop: 18,
        padding: 18,
        borderRadius: 28,
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: 'rgba(226,232,240,0.95)',
    },
    searchBox: {
        height: 48,
        paddingHorizontal: 14,
        borderRadius: 16,
        backgroundColor: COLORS.bg,
        borderWidth: 1,
        borderColor: 'rgba(153,71,0,0.12)',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    searchInput: {
        flex: 1,
        color: COLORS.navy,
        fontSize: 14,
        fontWeight: '700',
        paddingVertical: 0,
    },

    tableCard: {
        marginTop: 18,
        padding: 18,
        borderRadius: 28,
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: 'rgba(226,232,240,0.95)',
    },
    tableTop: {
        marginBottom: 10,
    },
    tableTitle: {
        color: COLORS.navy,
        fontSize: 20,
        fontWeight: '900',
        letterSpacing: -0.4,
    },
    tableSubRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    filterButton: {
        height: 36,
        paddingHorizontal: 12,
        borderRadius: 999,
        backgroundColor: COLORS.brownSoft,
        borderWidth: 1,
        borderColor: 'rgba(153,71,0,0.16)',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    filterButtonText: {
        color: COLORS.brown,
        fontSize: 12,
        fontWeight: '900',
    },
    countBadge: {
        height: 36,
        paddingHorizontal: 12,
        borderRadius: 999,
        backgroundColor: COLORS.bg,
        borderWidth: 1,
        borderColor: 'rgba(153,71,0,0.12)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    countText: {
        color: COLORS.brown,
        fontSize: 12,
        fontWeight: '900',
    },

    appliedFilters: {
        marginBottom: 12,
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

    tableMeta: {
        marginBottom: 10,
        color: COLORS.slate,
        fontSize: 12,
        fontWeight: '800',
    },
    table: {
        width: TABLE_WIDTH,
    },
    tableHeader: {
        height: 42,
        paddingHorizontal: 12,
        backgroundColor: COLORS.headerBg,
        flexDirection: 'row',
        alignItems: 'center',
    },
    headerCell: {
        color: '#574237',
        fontSize: 11,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 0.6,
    },
    tableRow: {
        height: 46,
        paddingHorizontal: 12,
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(226,232,240,0.8)',
    },
    bodyCell: {
        color: COLORS.navy,
        fontSize: 14,
        fontWeight: '600',
        paddingRight: 12,
    },
    bodyCellStrong: {
        fontWeight: '800',
    },
    emptyRow: {
        height: 90,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emptyText: {
        color: COLORS.slate,
        fontSize: 13,
        fontWeight: '800',
    },

    pagination: {
        marginTop: 18,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
    },
    pageButton: {
        height: 38,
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
        fontSize: 12,
        fontWeight: '900',
    },
    pageButtonTextDisabled: {
        color: COLORS.slate,
    },
    pageIndicator: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: COLORS.brown,
        alignItems: 'center',
        justifyContent: 'center',
    },
    pageIndicatorText: {
        color: COLORS.white,
        fontSize: 13,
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
