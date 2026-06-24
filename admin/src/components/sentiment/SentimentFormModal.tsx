import { useState } from "react";

import { Modal } from "@/components/ui/Modal";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { ModalActions } from "../ui/ModalActions";

import type {
    SentimentFormModalState,
    SentimentOverview,
    SentimentTopic,
    SentimentType,
    TopicStatus,
} from "@/types/sentiment";

type SentimentFormModalProps = {
    modal: SentimentFormModalState;
    overview: SentimentOverview;
    onClose: () => void;
    onSaveOverview: (overview: SentimentOverview) => void;
    onSaveTopic: (topic: SentimentTopic) => void;
};

export const SentimentFormModal = ({
    modal,
    overview,
    onClose,
    onSaveOverview,
    onSaveTopic,
}: SentimentFormModalProps) => {
    if (!modal) return null;

    if (modal.type === "overview") {
        return (
            <Modal open title="Update Sentiment Overview" onClose={onClose}>
                <OverviewForm
                    overview={overview}
                    onClose={onClose}
                    onSave={onSaveOverview}
                />
            </Modal>
        );
    }

    return (
        <Modal
            open
            title={
                modal.mode === "add"
                    ? "Add Sentiment Topic"
                    : "Edit Sentiment Topic"
            }
            onClose={onClose}
        >
            <TopicForm
                topic={modal.topic}
                onClose={onClose}
                onSave={onSaveTopic}
            />
        </Modal>
    );
}

function OverviewForm({
    overview,
    onClose,
    onSave,
}: {
    overview: SentimentOverview;
    onClose: () => void;
    onSave: (overview: SentimentOverview) => void;
}) {
    const [form, setForm] = useState<SentimentOverview>(overview);

    const disabled =
        form.overallMood < 0 ||
        form.overallMood > 100 ||
        form.positivePercentage < 0 ||
        form.positivePercentage > 100 ||
        form.neutralPercentage < 0 ||
        form.neutralPercentage > 100 ||
        form.negativePercentage < 0 ||
        form.negativePercentage > 100 ||
        form.positivePercentage +
            form.neutralPercentage +
            form.negativePercentage !==
            100;

    return (
        <form className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
                <Input
                    label="Overall Mood"
                    value={String(form.overallMood)}
                    onChange={(value) =>
                        setForm({ ...form, overallMood: Number(value) || 0 })
                    }
                />
                
                <Input
                    label="Weekly Change"
                    value={String(form.weeklyChange)}
                    onChange={(value) =>
                        setForm({ ...form, weeklyChange: Number(value) || 0 })
                    }
                />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
                <Input
                    label="Positive"
                    value={String(form.positivePercentage)}
                    onChange={(value) =>
                        setForm({
                            ...form,
                            positivePercentage: Number(value) || 0,
                        })
                    }
                />

                <Input
                    label="Neutral"
                    value={String(form.neutralPercentage)}
                    onChange={(value) =>
                        setForm({
                            ...form,
                            neutralPercentage: Number(value) || 0,
                        })
                    }
                />

                <Input
                    label="Negative"
                    value={String(form.negativePercentage)}
                    onChange={(value) =>
                        setForm({
                            ...form,
                            negativePercentage: Number(value) || 0,
                        })
                    }
                />
            </div>

            <ModalActions 
                onClose={onClose} 
                onSave={() => onSave(form)}
                disabled={disabled} 
            />
        </form>
    );
}

function TopicForm({
    topic,
    onClose,
    onSave,
}: {
    topic?: SentimentTopic;
    onClose: () => void;
    onSave: (topic: SentimentTopic) => void;
}) {
    const [form, setForm] = useState<SentimentTopic>(
        topic ?? {
            id: Date.now(),
            title: "",
            description: "",
            sentimentType: "Positive",
            percentage: 0,
            source: "",
            status: "Trending",
        },
    );

    const disabled =
        form.title.trim().length === 0 ||
        form.description.trim().length === 0 ||
        form.source.trim().length === 0 ||
        form.percentage < 0 ||
        form.percentage > 100;

    return (
        <form className="space-y-4">
            <Input
                label="Title"
                value={form.title}
                onChange={(value) => setForm({ ...form, title: value })}
            />

            <Input
                label="Description"
                value={form.description}
                onChange={(value) => setForm({ ...form, description: value })}
            />

            <div className="grid gap-4 sm:grid-cols-2">
                <Select
                    label="Sentiment Type"
                    value={form.sentimentType}
                    options={["Positive", "Neutral", "Negative"]}
                    onChange={(value) =>
                        setForm({
                            ...form,
                            sentimentType: value as SentimentType,
                        })
                    }
                />
                <Input
                    label="Percentage"
                    value={String(form.percentage)}
                    onChange={(value) =>
                        setForm({ ...form, percentage: Number(value) || 0 })
                    }
                />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <Input
                    label="Source"
                    value={form.source}
                    onChange={(value) => setForm({ ...form, source: value })}
                />
                <Select
                    label="Status"
                    value={form.status}
                    options={["Trending", "Inactive"]}
                    onChange={(value) =>
                        setForm({ ...form, status: value as TopicStatus })
                    }
                />
            </div>

            <ModalActions 
                onClose={onClose} 
                onSave={() => onSave(form)}
                disabled={disabled} 
            />
        </form>
    );
}
