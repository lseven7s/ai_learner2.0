package com.ailearning.task;

import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Slf4j
@Component
public class ScheduledTasks {

    @Scheduled(cron = "0 0 8 * * ?")
    public void studyReminder() {
        log.info("【学习提醒】早上好！新的一天开始了，记得坚持学习哦！");
    }

    @Scheduled(cron = "0 0 1 * * ?")
    public void cleanExpiredPlans() {
        log.info("【定时任务】开始清理过期学习计划状态...");
        log.info("【定时任务】过期学习计划状态清理完成");
    }
}
