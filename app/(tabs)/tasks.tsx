import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, CategoryColors } from '@/constants/Colors';
import { Spacing, FontSizes, BorderRadius, Shadows } from '@/constants/theme';
import Card from '@/components/ui/Card';
import { useTasksStore } from '../../store/tasks-store';
import { useUserStore } from '../../store/user-store';
import { useTasks } from '@/hooks/useTasks';
import { TaskCategory } from '@/types';
import { getDailyItem } from '@/lib/daily-content';
import { DAILY_TASKS } from '@/constants/tasks';

const CATEGORIES: { key: TaskCategory | 'all'; label: string; icon: string }[] = [
  { key: 'all', label: 'Tümü', icon: '🌟' },
  { key: 'namaz', label: 'Namaz', icon: '🕌' },
  { key: 'zikir', label: 'Zikir', icon: '📿' },
  { key: 'yemek', label: 'Yemek', icon: '🍽️' },
  { key: 'uyku', label: 'Uyku', icon: '🌙' },
  { key: 'temizlik', label: 'Temizlik', icon: '💧' },
  { key: 'sosyal', label: 'Sosyal', icon: '🤝' },
  { key: 'sadaka', label: 'Sadaka', icon: '💝' },
  { key: 'ilim', label: 'İlim', icon: '📖' },
];

const DIFFICULTY_MAP: Record<string, { label: string; color: string }> = {
  easy: { label: 'Kolay', color: Colors.sageGreen },
  medium: { label: 'Orta', color: Colors.warmAmber },
  advanced: { label: 'İleri', color: Colors.dustyRose },
};

export default function TasksScreen() {
  const { tasks, completedToday, totalToday, weeklyCompleted, weeklyTotal } = useTasksStore();
  const { streak } = useUserStore();
  const { completeTask } = useTasks();
  const [selectedCategory, setSelectedCategory] = useState<TaskCategory | 'all'>('all');
  const [expandedTask, setExpandedTask] = useState<string | null>(null);

  const dailySunnahTask = getDailyItem(DAILY_TASKS);

  const filteredTasks =
    selectedCategory === 'all'
      ? tasks
      : tasks.filter((t) => t.category === selectedCategory);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.cream} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* ===== HEADER ===== */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Sünnet Görevleri</Text>
          <Text style={styles.headerSubtitle}>Günlük alışkanlıklarını oluştur</Text>
        </View>

        {/* ===== PROGRESS STRIP ===== */}
        <View style={styles.progressStrip}>
          <View style={styles.progressItem}>
            <View style={styles.progressRing}>
              <Text style={styles.progressNumber}>{completedToday}</Text>
              <Text style={styles.progressDivider}>/{totalToday}</Text>
            </View>
            <Text style={styles.progressLabel}>Bugün</Text>
          </View>
          <View style={styles.progressSeparator} />
          <View style={styles.progressItem}>
            <View style={styles.progressRing}>
              <Text style={styles.progressNumber}>{weeklyCompleted}</Text>
              <Text style={styles.progressDivider}>/{weeklyTotal}</Text>
            </View>
            <Text style={styles.progressLabel}>Bu Hafta</Text>
          </View>
          <View style={styles.progressSeparator} />
          <View style={styles.progressItem}>
            <Text style={styles.streakNumber}>🔥 {streak}</Text>
            <Text style={styles.progressLabel}>Gün Streak</Text>
          </View>
        </View>

        {/* ===== GÜNÜN SÜNNETİ FEATURE ===== */}
        <Card style={styles.dailyFeatureCard} variant="elevated">
          <View style={styles.featureLabelContainer}>
            <Text style={styles.featureLabel}>GÜNÜN SÜNNETİ</Text>
          </View>
          <TouchableOpacity 
            style={styles.featureContent}
            onPress={() => completeTask(dailySunnahTask.id, dailySunnahTask.category as any)}
            activeOpacity={0.8}
          >
            <Text style={styles.featureTitle}>{dailySunnahTask.title}</Text>
            <Text style={styles.featureDescription}>{dailySunnahTask.description}</Text>
            <View style={styles.featureMeta}>
              <Badge label={dailySunnahTask.category} category={dailySunnahTask.category as any} size="medium" />
              <View style={styles.featureEvidence}>
                <Ionicons name="book-outline" size={14} color={Colors.goldAccent} />
                <Text style={styles.featureSource}>{dailySunnahTask.evidence}</Text>
              </View>
            </View>
          </TouchableOpacity>
        </Card>

        {/* ===== CATEGORY FILTER ===== */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        >
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.key}
              style={[
                styles.categoryChip,
                selectedCategory === cat.key && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(cat.key)}
              activeOpacity={0.7}
            >
              <Text style={styles.categoryIcon}>{cat.icon}</Text>
              <Text
                style={[
                  styles.categoryLabel,
                  selectedCategory === cat.key && styles.categoryLabelActive,
                ]}
              >
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ===== TASK LIST ===== */}
        {filteredTasks.map((task) => {
          const diff = DIFFICULTY_MAP[task.difficulty];
          const isExpanded = expandedTask === task.id;
          return (
            <Card key={task.id} style={styles.taskCard}>
              <TouchableOpacity
                style={styles.taskRow}
                onPress={() => completeTask(task.id, task.category)}
                activeOpacity={0.8}
              >
                {/* Checkbox */}
                <View style={[styles.checkbox, task.isCompleted && styles.checkboxChecked]}>
                  {task.isCompleted && (
                    <Ionicons name="checkmark" size={16} color={Colors.textInverse} />
                  )}
                </View>

                {/* Content */}
                <View style={styles.taskContent}>
                  <Text
                    style={[styles.taskTitle, task.isCompleted && styles.taskTitleDone]}
                    numberOfLines={2}
                  >
                    {task.title}
                  </Text>
                  <View style={styles.taskMeta}>
                    <Badge label={task.category} category={task.category} />
                    <Badge label={diff.label} color={diff.color} />
                    <Text style={styles.taskTime}>~{task.estimatedMinutes} dk</Text>
                  </View>
                </View>

                {/* Expand */}
                <TouchableOpacity
                  onPress={() => setExpandedTask(isExpanded ? null : task.id)}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Ionicons
                    name={isExpanded ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color={Colors.textTertiary}
                  />
                </TouchableOpacity>
              </TouchableOpacity>

              {/* Expanded Content */}
              {isExpanded && (
                <View style={styles.expandedContent}>
                  <Text style={styles.expandedDescription}>{task.description}</Text>
                  <View style={styles.evidenceRow}>
                    <Ionicons name="book-outline" size={14} color={Colors.textTertiary} />
                    <Text style={styles.evidenceText}>{task.evidence}</Text>
                  </View>

                  {/* Mini completion dots — mock last 7 days */}
                  <View style={styles.dotsRow}>
                    <Text style={styles.dotsLabel}>Son 7 gün:</Text>
                    {[true, true, false, true, true, true, false].map((done, i) => (
                      <View
                        key={i}
                        style={[styles.dot, done ? styles.dotDone : styles.dotMissed]}
                      />
                    ))}
                  </View>
                </View>
              )}
            </Card>
          );
        })}

        {/* ===== WEEKLY CHALLENGE ===== */}
        <Card style={styles.weeklyCard} variant="elevated">
          <View style={styles.weeklyHeader}>
            <Text style={styles.weeklyIcon}>🌸</Text>
            <View>
              <Text style={styles.weeklyTitle}>Haftalık Görev</Text>
              <Text style={styles.weeklyDeadline}>Cuma'ya kadar</Text>
            </View>
          </View>
          <Text style={styles.weeklyText}>Bu hafta bir akrabını ara ve hal hatır sor</Text>
          <View style={styles.weeklyMeta}>
            <Badge label="sosyal" category="sosyal" size="medium" />
            <Text style={styles.weeklyEvidence}>Buhârî, Edeb 10</Text>
          </View>
        </Card>

        <View style={{ height: Spacing['4xl'] }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cream,
  },
  scrollContent: {
    paddingBottom: Spacing['4xl'],
  },
  header: {
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.base,
    paddingBottom: Spacing.md,
  },
  headerTitle: {
    fontSize: FontSizes['3xl'],
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  headerSubtitle: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  // Progress strip
  progressStrip: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginHorizontal: Spacing.base,
    marginBottom: Spacing.lg,
    backgroundColor: Colors.warmWhite,
    borderRadius: BorderRadius.card,
    paddingVertical: Spacing.lg,
    ...Shadows.small,
  },
  progressItem: {
    alignItems: 'center',
    flex: 1,
  },
  progressRing: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  progressNumber: {
    fontSize: FontSizes['2xl'],
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  progressDivider: {
    fontSize: FontSizes.md,
    color: Colors.textTertiary,
    fontWeight: '500',
  },
  progressLabel: {
    fontSize: FontSizes.xs,
    color: Colors.textTertiary,
    fontWeight: '500',
    marginTop: 4,
  },
  progressSeparator: {
    width: 1,
    height: 32,
    backgroundColor: Colors.softBeige,
  },
  streakNumber: {
    fontSize: FontSizes['2xl'],
    fontWeight: '700',
    color: Colors.warmAmber,
  },
  // Categories
  categoriesContainer: {
    paddingHorizontal: Spacing.base,
    paddingBottom: Spacing.base,
    gap: Spacing.sm,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 20,
    backgroundColor: Colors.warmWhite,
    gap: 6,
    borderWidth: 1.5,
    borderColor: Colors.softBeige,
  },
  categoryChipActive: {
    backgroundColor: Colors.goldAccent + '15',
    borderColor: Colors.goldAccent,
  },
  categoryIcon: {
    fontSize: 16,
  },
  categoryLabel: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  categoryLabelActive: {
    color: Colors.goldAccent,
    fontWeight: '700',
  },
  // Task Card
  taskCard: {
    marginHorizontal: Spacing.base,
    marginBottom: Spacing.md,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: Colors.softBeige,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: Colors.sageGreen,
    borderColor: Colors.sageGreen,
  },
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.textPrimary,
    lineHeight: 22,
    marginBottom: Spacing.sm,
  },
  taskTitleDone: {
    textDecorationLine: 'line-through',
    color: Colors.textTertiary,
  },
  taskMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flexWrap: 'wrap',
  },
  taskTime: {
    fontSize: FontSizes.xs,
    color: Colors.textTertiary,
  },
  // Expanded content
  expandedContent: {
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.softBeige,
    marginLeft: 40,
  },
  expandedDescription: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginBottom: Spacing.md,
  },
  evidenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  evidenceText: {
    fontSize: FontSizes.sm,
    color: Colors.textTertiary,
    fontStyle: 'italic',
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  dotsLabel: {
    fontSize: FontSizes.xs,
    color: Colors.textTertiary,
    marginRight: 4,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  dotDone: {
    backgroundColor: Colors.sageGreen,
  },
  dotMissed: {
    backgroundColor: Colors.softBeige,
  },
  // Weekly
  weeklyCard: {
    marginHorizontal: Spacing.base,
    marginTop: Spacing.md,
    backgroundColor: Colors.dustyRose + '10',
    borderLeftWidth: 4,
    borderLeftColor: Colors.dustyRose,
  },
  weeklyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  weeklyIcon: {
    fontSize: 24,
  },
  weeklyTitle: {
    fontSize: FontSizes.base,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  weeklyDeadline: {
    fontSize: FontSizes.xs,
    color: Colors.textTertiary,
  },
  weeklyText: {
    fontSize: FontSizes.md,
    color: Colors.textPrimary,
    lineHeight: 22,
    marginBottom: Spacing.md,
  },
  weeklyMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  weeklyEvidence: {
    fontSize: FontSizes.xs,
    color: Colors.textTertiary,
    fontStyle: 'italic',
  },
  // Daily Feature Card
  dailyFeatureCard: {
    marginHorizontal: Spacing.base,
    marginBottom: Spacing.lg,
    padding: Spacing.xl,
    backgroundColor: Colors.warmWhite,
    borderWidth: 1,
    borderColor: Colors.goldAccent + '30',
  },
  featureLabelContainer: {
    marginBottom: 8,
  },
  featureLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.goldAccent,
    letterSpacing: 1,
    fontFamily: 'DMSans-Bold',
  },
  featureContent: {
    gap: 10,
  },
  featureTitle: {
    fontSize: FontSizes.xl,
    fontFamily: 'DMSans-Bold',
    color: Colors.textPrimary,
  },
  featureDescription: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  featureMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  featureEvidence: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  featureSource: {
    fontSize: 11,
    color: Colors.goldAccent,
    fontFamily: 'DMSans-Medium',
  },
});
