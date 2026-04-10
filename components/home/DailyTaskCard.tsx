import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { Colors, CategoryColors } from '@/constants/Colors';
import { Spacing, FontSizes, BorderRadius } from '@/constants/theme';
import { useTasksStore } from '../../store/tasks-store';
import { useUserStore } from '../../store/user-store';
import { useTasks } from '@/hooks/useTasks';
import { Ionicons } from '@expo/vector-icons';

import { getDailyItem } from '@/lib/daily-content';
import { DAILY_TASKS } from '@/constants/tasks';

export default function DailyTaskCard() {
  const { tasks, completedToday, totalToday } = useTasksStore();
  const { streak } = useUserStore();
  const { completeTask } = useTasks();

  const dailySunnahTask = getDailyItem(DAILY_TASKS);
  
  // Show 2 other random tasks
  const otherTasks = tasks.slice(0, 2);

  return (
    <Card style={styles.card} variant="elevated">
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Günlük Sünnet Görevleri</Text>
          <Text style={styles.subtitle}>{completedToday}/{totalToday} tamamlandı</Text>
        </View>
        <View style={styles.streakBadge}>
          <Text style={styles.streakText}>🔥 {streak || 0} gün</Text>
        </View>
      </View>

      {/* Progress */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBg}>
          <View
            style={[
              styles.progressFill,
              { width: `${(completedToday / totalToday) * 100}%` },
            ]}
          />
        </View>
      </View>

      {/* Daily Sunnah Feature */}
      <View style={styles.dailyFeature}>
        <View style={styles.featureHeader}>
          <Text style={styles.featureTag}>Günün Sünneti</Text>
        </View>
        <TouchableOpacity 
          style={styles.featureCard}
          onPress={() => completeTask(dailySunnahTask.id, dailySunnahTask.category as any)}
          activeOpacity={0.8}
        >
          <Text style={styles.featureTitle}>{dailySunnahTask.title}</Text>
          <View style={styles.taskMeta}>
            <Badge label={dailySunnahTask.category} category={dailySunnahTask.category as any} />
            <Text style={styles.evidenceLabel}>Kaynak: {dailySunnahTask.evidence}</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.divider} />

      {/* Task List */}
      {otherTasks.map((task) => (
        <TouchableOpacity
          key={task.id}
          style={[styles.taskRow, task.isCompleted && styles.taskRowCompleted]}
          onPress={() => completeTask(task.id, task.category)}
          activeOpacity={0.7}
        >
          <View style={[styles.checkbox, task.isCompleted && styles.checkboxChecked]}>
            {task.isCompleted && (
              <Ionicons name="checkmark" size={14} color={Colors.textInverse} />
            )}
          </View>
          <View style={styles.taskContent}>
            <Text
              style={[styles.taskTitle, task.isCompleted && styles.taskTitleCompleted]}
              numberOfLines={1}
            >
              {task.title}
            </Text>
            <View style={styles.taskMeta}>
              <Badge label={task.category} category={task.category} />
              <Text style={styles.taskTime}>~{task.estimatedMinutes} dk</Text>
            </View>
          </View>
        </TouchableOpacity>
      ))}

      {/* See All */}
      <TouchableOpacity style={styles.seeAll}>
        <Text style={styles.seeAllText}>Tümünü Gör</Text>
        <Ionicons name="chevron-forward" size={16} color={Colors.goldAccent} />
      </TouchableOpacity>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: Spacing.base,
    marginBottom: Spacing.base,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  streakBadge: {
    backgroundColor: Colors.warmAmber + '20',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: 20,
  },
  streakText: {
    fontSize: FontSizes.sm,
    fontWeight: '700',
    color: Colors.warmAmber,
  },
  progressContainer: {
    marginBottom: Spacing.base,
  },
  progressBg: {
    height: 6,
    backgroundColor: Colors.softBeige,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: 6,
    backgroundColor: Colors.sageGreen,
    borderRadius: 3,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    gap: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.softBeige,
  },
  taskRowCompleted: {
    opacity: 0.6,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.softBeige,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: Colors.sageGreen,
    borderColor: Colors.sageGreen,
  },
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: FontSizes.md,
    color: Colors.textPrimary,
    fontWeight: '500',
    marginBottom: 4,
  },
  taskTitleCompleted: {
    textDecorationLine: 'line-through',
    color: Colors.textTertiary,
  },
  taskMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  taskTime: {
    fontSize: FontSizes.xs,
    color: Colors.textTertiary,
  },
  seeAll: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    paddingTop: Spacing.md,
  },
  seeAllText: {
    fontSize: FontSizes.md,
    color: Colors.goldAccent,
    fontWeight: '600',
  },
  dailyFeature: {
    backgroundColor: Colors.cream,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.goldAccent + '30',
  },
  featureHeader: {
    marginBottom: 8,
  },
  featureTag: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.goldAccent,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  featureCard: {
    gap: 8,
  },
  featureTitle: {
    fontSize: FontSizes.base,
    fontFamily: 'DMSans-Bold',
    color: Colors.textPrimary,
  },
  evidenceLabel: {
    fontSize: 10,
    color: Colors.textTertiary,
    fontStyle: 'italic',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.softBeige,
    marginVertical: Spacing.md,
  },
});
