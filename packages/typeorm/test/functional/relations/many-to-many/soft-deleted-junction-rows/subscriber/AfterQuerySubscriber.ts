import { EventSubscriber } from "../../../../../../src/decorator/listeners/EventSubscriber"
import type { EntitySubscriberInterface } from "../../../../../../src/subscriber/EntitySubscriberInterface"
import type { AfterQueryEvent } from "../../../../../../src/subscriber/event/QueryEvent"

@EventSubscriber()
export class AfterQuerySubscriber implements EntitySubscriberInterface {
    private calledQueries: string[] = []

    afterQuery(event: AfterQueryEvent): void {
        this.calledQueries.push(event.query)
    }

    getCalledQueries(): string[] {
        return this.calledQueries
    }

    clear(): void {
        this.calledQueries = []
    }
}
