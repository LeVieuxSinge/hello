<template>
    <div>
        <StudioHeading
            title="Practice"
            subtitle="Mandarin · Choose a skill or topic"
        />
        <div class="grid grid-cols-[minmax(0,1.75fr)_minmax(300px,1fr)] items-start gap-6 max-[901px]:grid-cols-1 max-[901px]:gap-4">
            <section class="grid gap-5">
                <LearningTopicPractice />
                <h2>
                    Practice tools
                </h2>
                <LearningPracticeTiles />
            </section>
            <LearningReviewCard />
        </div>
    </div>
</template>
